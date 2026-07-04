import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  LineChart,
  Line,
  PieChart,
  Pie,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Dashboard = () => {
  const { data: mahasiswa = [] } = useQuery({
    queryKey: ["dashboard-mahasiswa"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/mahasiswa");
      return res.data;
    },
  });

  const { data: dosen = [] } = useQuery({
    queryKey: ["dashboard-dosen"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/dosen");
      return res.data;
    },
  });

  const { data: matakuliah = [] } = useQuery({
    queryKey: ["dashboard-matakuliah"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/matakuliah");
      return res.data;
    },
  });

  const { data: users = [] } = useQuery({
    queryKey: ["dashboard-users"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/users");
      return res.data;
    },
  });

  const stats = useMemo(() => [
    { label: "Mahasiswa", value: mahasiswa.length, color: "primary" },
    { label: "Dosen", value: dosen.length, color: "success" },
    { label: "Mata Kuliah", value: matakuliah.length, color: "warning" },
    { label: "User", value: users.length, color: "info" },
  ], [mahasiswa, dosen, matakuliah, users]);

  const chartData = useMemo(() => [
    { name: "Mahasiswa", total: mahasiswa.length },
    { name: "Dosen", total: dosen.length },
    { name: "Mata Kuliah", total: matakuliah.length },
    { name: "User", total: users.length },
  ], [mahasiswa, dosen, matakuliah, users]);

  const pieData = useMemo(() => [
    { name: "Mahasiswa", value: mahasiswa.length },
    { name: "Dosen", value: dosen.length },
    { name: "Mata Kuliah", value: matakuliah.length },
    { name: "User", value: users.length },
  ], [mahasiswa, dosen, matakuliah, users]);

  const colors = ["#0d6efd", "#198754", "#ffc107", "#0dcaf0"];

  return (
    <div className="container-fluid">
      <div className="row g-3 mb-4">
        {stats.map((item) => (
          <div className="col-md-3" key={item.label}>
            <div className={`card border-${item.color} shadow-sm h-100`}>
              <div className="card-body">
                <h6 className="text-muted">{item.label}</h6>
                <h2 className="fw-bold">{item.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Grafik Ringkasan Data</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="total" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Distribusi Data</h5>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90}>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-1">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Tren Data</h5>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="total" stroke="#0d6efd" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
