import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Text,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const KaryawanCreate = () => {
  const [namaKaryawan, setNamaKaryawan] = useState("");
  const [jabatanKaryawan, setJabatanKaryawan] = useState("");
  const [posisiKaryawan, setPosisiKaryawan] = useState("");

  const navigate = useNavigate();

  const handleTambah = async () => {
    const url = "http://localhost/api/insertkaryawan.php";

    const body = {
      namaKaryawan,
      jabatanKaryawan,
      posisiKaryawan,
    };

    try {
      const response = await axios.post(url, body);

      if (response.data.STATUS === "BERHASIL") {
        navigate("/dashboard/Karyawan");
      } else {
        navigate("/dashboard/Karyawan/tambah");
      }
    } catch (error) {
      console.log(error);
      alert("Terjadi kesalahan saat menambah data");
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      width="100vw"
      height="100vh"
      justifyContent="center"
      alignItems="center"
    >
      <Card width="50vw" boxShadow="lg">
        <CardHeader>
          <Text fontSize="xl" fontWeight="bold">
            Form Tambah Karyawan
          </Text>
        </CardHeader>

        <CardBody>
          <Box display="flex" flexDirection="column" gap="10px">
            <Input
              placeholder="Nama Karyawan"
              value={namaKaryawan}
              onChange={(e) => setNamaKaryawan(e.target.value)}
            />

            <select
              value={jabatanKaryawan}
              onChange={(e) => setJabatanKaryawan(e.target.value)}
              className="form-select"
            >
              <option value="" disabled>
                Pilih Jabatan Karyawan
              </option>
              <option value="DIREKTUR">DIREKTUR</option>
              <option value="CEO">CEO</option>
              <option value="OPRASIONAL">OPRASIONAL</option>
              <option value="ADMIN">ADMIN</option>
              <option value="IT">IT</option>
              <option value="UMUM">UMUM</option>
            </select>

            <select
              value={posisiKaryawan}
              onChange={(e) => setPosisiKaryawan(e.target.value)}
              className="form-select"
            >
              <option value="" disabled>
                Pilih Posisi Karyawan
              </option>
              <option value="GDG ARIES">GDG ARIES</option>
              <option value="GDG TAURUS">GDG TAURUS</option>
              <option value="GDG GEMINI">GDG GEMINI</option>
              <option value="GDG LEO">GDG LEO</option>
              <option value="GDG VIRGO">GDG VIRGO</option>
              <option value="GDG LIBRA">GDG LIBRA</option>
              <option value="GDG SCORPIO">GDG SCORPIO</option>
              <option value="GDG SAGITARIUS">GDG SAGITARIUS</option>
              <option value="GDG CAPRICORN">GDG CAPRICORN</option>
              <option value="GDG AQUARIUS">GDG AQUARIUS</option>
            </select>

            <Button
              bg="teal.500"
              color="white"
              onClick={handleTambah}
            >
              Tambah Karyawan
            </Button>

            <Button
              as={Link}
              to="/dashboard/Karyawan"
              variant="outline"
            >
              Kembali
            </Button>
          </Box>
        </CardBody>
      </Card>
    </Box>
  );
};

export default KaryawanCreate;