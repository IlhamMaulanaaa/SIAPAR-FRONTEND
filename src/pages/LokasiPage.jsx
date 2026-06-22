import { useMemo, useState } from 'react';
import { MapPin, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable';
import { Alert, LoadingState } from '../components/Feedback';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import useResource from '../hooks/useResource';
import { api } from '../services/api';

const emptyForm = {
  namaGedung: '',
  lantai: '',
  namaRuangan: '',
  keterangan: '',
};

export default function LokasiPage() {
  const { data, loading, error, reload } = useResource(api.lokasi);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredData = useMemo(() => {
    const keyword = query.toLowerCase();
    return data.filter((item) =>
      [item.namaGedung, item.lantai, item.namaRuangan]
        .join(' ')
        .toLowerCase()
        .includes(keyword),
    );
  }, [data, query]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.idLokasi);
    setForm({
      namaGedung: item.namaGedung || '',
      lantai: item.lantai || '',
      namaRuangan: item.namaRuangan || '',
      keterangan: item.keterangan || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError('');

    try {
      if (editingId) {
        await api.lokasi.update(editingId, form);
      } else {
        await api.lokasi.create(form);
      }
      setModalOpen(false);
      await reload();
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Hapus lokasi ${item.namaGedung} - ${item.namaRuangan}?`,
    );
    if (!confirmed) return;

    try {
      await api.lokasi.remove(item.idLokasi);
      await reload();
    } catch (requestError) {
      window.alert(requestError.message);
    }
  };

  const columns = [
    {
      key: 'lokasi',
      label: 'Lokasi',
      render: (item) => (
        <div className="cell-title">
          <MapPin size={18} />
          <div>
            <strong>{item.namaGedung}</strong>
            <span>{item.namaRuangan}</span>
          </div>
        </div>
      ),
    },
    { key: 'lantai', label: 'Lantai' },
    {
      key: 'keterangan',
      label: 'Keterangan',
      render: (item) => item.keterangan || '-',
    },
    {
      key: 'actions',
      label: 'Aksi',
      render: (item) => (
        <div className="table-actions">
          <button
            className="icon-button"
            type="button"
            aria-label="Ubah lokasi"
            onClick={() => openEdit(item)}
          >
            <Pencil size={17} />
          </button>
          <button
            className="icon-button icon-button--danger"
            type="button"
            aria-label="Hapus lokasi"
            onClick={() => handleDelete(item)}
          >
            <Trash2 size={17} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Master data"
        title="Lokasi APAR"
        description="Daftar gedung dan ruangan yang menjadi titik penempatan APAR."
        action={
          <button className="button button--primary" onClick={openCreate}>
            <Plus size={18} />
            Tambah lokasi
          </button>
        }
      />

      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            placeholder="Cari gedung, lantai, atau ruangan"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <span className="toolbar__count">{filteredData.length} lokasi</span>
      </div>

      {error && <Alert>{error}</Alert>}
      {loading ? (
        <LoadingState />
      ) : (
        <DataTable
          columns={columns}
          rows={filteredData}
          rowKey="idLokasi"
          emptyTitle="Lokasi belum tersedia"
          emptyDescription="Tambahkan lokasi sebelum mendata unit APAR."
        />
      )}

      <Modal
        open={modalOpen}
        title={editingId ? 'Ubah lokasi' : 'Tambah lokasi'}
        description="Lengkapi identitas lokasi penempatan APAR."
        onClose={() => setModalOpen(false)}
      >
        <form className="form" onSubmit={handleSubmit}>
          {formError && <Alert>{formError}</Alert>}
          <div className="form-grid">
            <label className="field">
              <span>Nama gedung</span>
              <input
                value={form.namaGedung}
                onChange={(event) =>
                  setForm({ ...form, namaGedung: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Lantai</span>
              <input
                value={form.lantai}
                placeholder="Contoh: 2"
                onChange={(event) =>
                  setForm({ ...form, lantai: event.target.value })
                }
                required
              />
            </label>
            <label className="field form-grid__full">
              <span>Nama ruangan</span>
              <input
                value={form.namaRuangan}
                onChange={(event) =>
                  setForm({ ...form, namaRuangan: event.target.value })
                }
                required
              />
            </label>
            <label className="field form-grid__full">
              <span>Keterangan</span>
              <textarea
                rows="3"
                value={form.keterangan}
                onChange={(event) =>
                  setForm({ ...form, keterangan: event.target.value })
                }
              />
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
