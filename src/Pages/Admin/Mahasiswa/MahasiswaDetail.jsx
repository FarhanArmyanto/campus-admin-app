const MahasiswaDetail = ({ data }) => {
  return (
    <div className="card">
      <div className="card-header">
        Detail Mahasiswa
      </div>

      <div className="card-body">
        <p>
          <strong>NIM :</strong> {data.nim}
        </p>

        <p>
          <strong>Nama :</strong> {data.nama}
        </p>
      </div>
    </div>
  );
};

export default MahasiswaDetail;