import { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, UserRound } from 'lucide-react';
import DataTable from '../components/DataTable';
import { Alert, LoadingState } from '../components/Feedback';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';
import useResource from '../hooks/useResource';
import { api } from '../services/api';

const emptyForm = {
  nama: '',
  nip: '',
  noTelepon: '',
  spesialisasi: '',
  statusAktif: true,
};

export default function TeknisiPage() {
  const { data, loading, error, reload } = useResource(api.teknisi);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredData = useMemo(() => {
    const keyword = query.toLowerCase();
    return data.filter((item) =>
      [item.nama, item.nip, item.spesialisasi]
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
    setEditingId(item.idTeknisi);
    setForm({
      nama: item.nama || '',
      nip: item.nip || '',
      noTelepon: item.noTelepon || '',
      spesialisasi: item.spesialisasi || '',
      statusAktif: item.statusAktif ?? true,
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
        await api.teknisi.update(editingId, form);
      } else {
        await api.teknisi.create(form);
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
    if (!window.confirm(`Hapus teknisi ${item.nama}?`)) return;

    try {
      await api.teknisi.remove(item.idTeknisi);
      await reload();
    } catch (requestError) {
      window.alert(requestError.message);
    }
  };

  const columns = [
    {
      key: 'nama',
      label: 'Teknisi',
      render: (item) => (
        <div className="cell-title">
          <UserRound size={18} />
          <div>
            <strong>{item.nama}</strong>
            <span>NIP {item.nip}</span>
          </div>
        </div>
      ),
    },
    { key: 'noTelepon', label: 'Nomor telepon' },
    {
      key: 'spesialisasi',
      label: 'Spesialisasi',
      render: (item) => item.spesialisasi || '-',
    },
    {
      key: 'statusAktif',
      label: 'Status',
      render: (item) => (
        <span
          className={`badge ${item.statusAktif ? 'badge--success' : 'badge--neutral'}`}
        >
          {item.statusAktif ? 'Aktif' : 'Tidak aktif'}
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
            aria-label="Ubah teknisi"
            onClick={() => openEdit(item)}
          >
            <Pencil size={17} />
          </button>
          <button
            className="icon-button icon-button--danger"
            type="button"
            aria-label="Hapus teknisi"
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
        title="Teknisi"
        description="Kelola petugas yang melaksanakan pemeriksaan dan perawatan APAR."
        action={
          <button className="button button--primary" onClick={openCreate}>
            <Plus size={18} />
            Tambah teknisi
          </button>
        }
      />

      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            placeholder="Cari nama, NIP, atau spesialisasi"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <span className="toolbar__count">{filteredData.length} teknisi</span>
      </div>

      {error && <Alert>{error}</Alert>}
      {loading ? (
        <LoadingState />
      ) : (
        <DataTable
          columns={columns}
          rows={filteredData}
          rowKey="idTeknisi"
          emptyTitle="Teknisi belum tersedia"
          emptyDescription="Tambahkan teknisi sebelum membuat jadwal pemeriksaan."
        />
      )}

      <Modal
        open={modalOpen}
        title={editingId ? 'Ubah teknisi' : 'Tambah teknisi'}
        description="Data teknisi digunakan saat membuat jadwal dan riwayat."
        onClose={() => setModalOpen(false)}
      >
        <form className="form" onSubmit={handleSubmit}>
          {formError && <Alert>{formError}</Alert>}
          <div className="form-grid">
            <label className="field">
              <span>Nama lengkap</span>
              <input
                value={form.nama}
                onChange={(event) =>
                  setForm({ ...form, nama: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>NIP</span>
              <input
                value={form.nip}
                onChange={(event) =>
                  setForm({ ...form, nip: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Nomor telepon</span>
              <input
                type="tel"
                value={form.noTelepon}
                onChange={(event) =>
                  setForm({ ...form, noTelepon: event.target.value })
                }
                required
              />
            </label>
            <label className="field">
              <span>Spesialisasi</span>
              <input
                value={form.spesialisasi}
                onChange={(event) =>
                  setForm({ ...form, spesialisasi: event.target.value })
                }
              />
            </label>
            <label className="checkbox form-grid__full">
              <input
                type="checkbox"
                checked={form.statusAktif}
                onChange={(event) =>
                  setForm({ ...form, statusAktif: event.target.checked })
                }
              />
              Teknisi aktif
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
