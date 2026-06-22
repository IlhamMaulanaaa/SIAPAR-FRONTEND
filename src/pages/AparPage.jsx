import { useMemo, useState } from 'react';
import {
  CircleGauge,
  Flame,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import DataTable from '../components/DataTable';
import { Alert, LoadingState } from '../components/Feedback';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import useResource from '../hooks/useResource';
import { api } from '../services/api';
import { formatDate, locationName } from '../utils/format';

const emptyForm = {
  kodeUnit: '',
  jenisApar: 'Dry Chemical Powder',
  kapasitas: '',
  merk: '',
  tanggalProduksi: '',
  tanggalExpired: '',
  tekananStandar: '',
  statusKondisi: 'Baik',
  idLokasi: '',
};

const statusClass = {
  Baik: 'badge--success',
  Rusak: 'badge--danger',
  Perawatan: 'badge--warning',
};

export default function AparPage() {
  const aparResource = useResource(api.apar);
  const lokasiResource = useResource(api.lokasi);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredData = useMemo(() => {
    const keyword = query.toLowerCase();
    return aparResource.data.filter((item) => {
      const matchesQuery = [
        item.kodeUnit,
        item.jenisApar,
        item.merk,
        locationName(item.lokasi),
      ]
        .join(' ')
        .toLowerCase()
        .includes(keyword);
      const matchesStatus =
        status === 'Semua' || item.statusKondisi === status;
      return matchesQuery && matchesStatus;
    });
  }, [aparResource.data, query, status]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.idApar);
    setForm({
      kodeUnit: item.kodeUnit || '',
      jenisApar: item.jenisApar || 'Dry Chemical Powder',
      kapasitas: item.kapasitas ?? '',
      merk: item.merk || '',
      tanggalProduksi: item.tanggalProduksi || '',
      tanggalExpired: item.tanggalExpired || '',
      tekananStandar: item.tekananStandar || '',
      statusKondisi: item.statusKondisi || 'Baik',
      idLokasi: item.lokasi?.idLokasi?.toString() || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.tanggalExpired <= form.tanggalProduksi) {
      setFormError('Tanggal kedaluwarsa harus setelah tanggal produksi.');
      return;
    }

    const payload = {
      kodeUnit: form.kodeUnit.trim(),
      jenisApar: form.jenisApar,
      kapasitas: Number(form.kapasitas),
      merk: form.merk.trim(),
      tanggalProduksi: form.tanggalProduksi,
      tanggalExpired: form.tanggalExpired,
      tekananStandar: form.tekananStandar.trim(),
      statusKondisi: form.statusKondisi,
      lokasi: { idLokasi: Number(form.idLokasi) },
    };

    setSubmitting(true);
    setFormError('');

    try {
      if (editingId) {
        await api.apar.update(editingId, payload);
      } else {
        await api.apar.create(payload);
      }
      setModalOpen(false);
      await aparResource.reload();
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Hapus unit APAR ${item.kodeUnit}?`)) return;

    try {
      await api.apar.remove(item.idApar);
      await aparResource.reload();
    } catch (requestError) {
      window.alert(requestError.message);
    }
  };

  const columns = [
    {
      key: 'unit',
      label: 'Unit APAR',
      render: (item) => (
        <div className="cell-title">
          <Flame size={18} />
          <div>
            <strong>{item.kodeUnit}</strong>
            <span>
              {item.merk} · {item.jenisApar}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'lokasi',
      label: 'Lokasi',
      render: (item) => (
        <div className="inline-detail">
          <MapPin size={15} />
          {locationName(item.lokasi)}
        </div>
      ),
    },
    {
      key: 'spesifikasi',
      label: 'Spesifikasi',
      render: (item) => (
        <div>
          <strong>{item.kapasitas} kg</strong>
          <div className="muted-text">
            {item.tekananStandar || 'Tekanan tidak dicatat'}
          </div>
        </div>
      ),
    },
    {
      key: 'expired',
      label: 'Kedaluwarsa',
      render: (item) => formatDate(item.tanggalExpired),
    },
    {
      key: 'status',
      label: 'Kondisi',
      render: (item) => (
        <span
          className={`badge ${statusClass[item.statusKondisi] || 'badge--neutral'}`}
        >
          {item.statusKondisi}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Aksi',
      render: (item) => (
        <div className="table-actions">
          <button
            className="icon-button"
            type="button"
            aria-label="Ubah APAR"
            onClick={() => openEdit(item)}
          >
            <Pencil size={17} />
          </button>
          <button
            className="icon-button icon-button--danger"
            type="button"
            aria-label="Hapus APAR"
            onClick={() => handleDelete(item)}
          >
            <Trash2 size={17} />
          </button>
        </div>
      ),
    },
  ];

  const loading = aparResource.loading || lokasiResource.loading;

  return (
    <>
      <PageHeader
        eyebrow="Inventaris"
        title="Data APAR"
        description="Pantau identitas, spesifikasi, lokasi, dan kondisi setiap unit APAR."
        action={
          <button className="button button--primary" onClick={openCreate}>
            <Plus size={18} />
            Tambah APAR
          </button>
        }
      />

      <div className="toolbar toolbar--filters">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            placeholder="Cari kode, jenis, merek, atau lokasi"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="filter-select">
          <CircleGauge size={17} />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option>Semua</option>
            <option>Baik</option>
            <option>Perawatan</option>
            <option>Rusak</option>
          </select>
        </label>
        <span className="toolbar__count">{filteredData.length} unit</span>
      </div>

      {(aparResource.error || lokasiResource.error) && (
        <Alert>{aparResource.error || lokasiResource.error}</Alert>
      )}
      {loading ? (
        <LoadingState />
      ) : (
        <DataTable
          columns={columns}
          rows={filteredData}
          rowKey="idApar"
          emptyTitle="Data APAR belum tersedia"
          emptyDescription="Tambahkan unit setelah lokasi penempatan tersedia."
        />
      )}

      <Modal
        open={modalOpen}
        title={editingId ? 'Ubah data APAR' : 'Tambah APAR'}
        description="Pastikan kode unit unik dan tanggal sudah sesuai."
        onClose={() => setModalOpen(false)}
      >
        <form className="form" onSubmit={handleSubmit}>
          {formError && <Alert>{formError}</Alert>}
          <div className="form-grid">
            <label className="field">
              <span>Kode unit</span>
              <input
                value={form.kodeUnit}
                onChange={(event) =>
                  setForm({ ...form, kodeUnit: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Jenis APAR</span>
              <select
                value={form.jenisApar}
                onChange={(event) =>
                  setForm({ ...form, jenisApar: event.target.value })
                }
              >
                <option>Dry Chemical Powder</option>
                <option>Carbon Dioxide</option>
                <option>Foam</option>
                <option>Clean Agent</option>
              </select>
            </label>
            <label className="field">
              <span>Merek</span>
              <input
                value={form.merk}
                onChange={(event) =>
                  setForm({ ...form, merk: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Kapasitas (kg)</span>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={form.kapasitas}
                onChange={(event) =>
                  setForm({ ...form, kapasitas: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Tanggal produksi</span>
              <input
                type="date"
                value={form.tanggalProduksi}
                onChange={(event) =>
                  setForm({ ...form, tanggalProduksi: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Tanggal kedaluwarsa</span>
              <input
                type="date"
                value={form.tanggalExpired}
                onChange={(event) =>
                  setForm({ ...form, tanggalExpired: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Tekanan standar</span>
              <input
                value={form.tekananStandar}
                placeholder="Contoh: 15 bar"
                onChange={(event) =>
                  setForm({ ...form, tekananStandar: event.target.value })
                }
              />
            </label>
            <label className="field">
              <span>Kondisi</span>
              <select
                value={form.statusKondisi}
                onChange={(event) =>
                  setForm({ ...form, statusKondisi: event.target.value })
                }
              >
                <option>Baik</option>
                <option>Perawatan</option>
                <option>Rusak</option>
              </select>
            </label>
            <label className="field form-grid__full">
              <span>Lokasi</span>
              <select
                value={form.idLokasi}
                onChange={(event) =>
                  setForm({ ...form, idLokasi: event.target.value })
                }
                required
              >
                <option value="">Pilih lokasi</option>
                {lokasiResource.data.map((item) => (
                  <option key={item.idLokasi} value={item.idLokasi}>
                    {locationName(item)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="form-actions">
            <button
              className="button button--secondary"
              type="button"
              onClick={() => setModalOpen(false)}
            >
              Batal
            </button>
            <button className="button button--primary" disabled={submitting}>
              {submitting ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
