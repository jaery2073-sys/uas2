import { Portal,Box, Button, CloseButton, Dialog, Heading, Table, Text } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DialogTitle,DialogTrigger,DialogBackdrop,DialogActionTrigger,DialogPositioner,DialogFooter,DialogContent} from "@chakra-ui/react";
import { DialogBody } from "@chakra-ui/react";
import { Navigate } from "react-router-dom";



const handleHapus = async (id) => {
  const url = "http://localhost/api/Karyawandelete.php"
  const body = {idKaryawan : idKaryawan}

  try{
    const response = await axios.post(url,body);

    if (response.data.STATUS === "BERHASIL"){
        navigate("/dashboard");
    }
  } catch (error){
      console.log(error)
  }
}

const Karyawan = () => {
  const [user,setUser] = useState([]);

  const selectKaryawan = async () => {
    const url = "http://localhost/api/readkaryawan.php";
    try{
      const response = await axios.get(url);
      setUser(response.data["DATA"]);
    }catch (error){
      console.log(error);
    }
  };
  
  useEffect(() => {
      selectKaryawan();
  },[]);

  return (
    <>
      <Heading size="xl" textAlign="center" padding="10px">
        Tabel Karyawan
      </Heading>
      <Box padding = "10px">
        <Button as={Link} to="tambah" variant="solid" bgColor="teal">
          Tambah Karyawan
        </Button>
      </Box>

     <Table.Root>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Id</Table.ColumnHeader>
          <Table.ColumnHeader>nama</Table.ColumnHeader>
          <Table.ColumnHeader>Jabatan</Table.ColumnHeader>
          <Table.ColumnHeader>Posisi</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {user.map((item,index) => (
          <Table.Row key={item.idKaryawan}>
            <Table.Cell>{index + 1}</Table.Cell>
            <Table.Cell>{item.namaKaryawan}</Table.Cell>
            <Table.Cell>{item.jabatanKaryawan}</Table.Cell>
            <Table.Cell>{item.posisiKaryawan}</Table.Cell>
         
              <Button 
                as={Link}
                to={`update/${item.idKaryawan}`}
                margin="2px"
                bgColor="blue.400"
                >
                  ubah 
                </Button>

          <Dialog.Root>

          <Dialog.Trigger asChild>
            <Button margin="2px" bgColor = "red.400">
              Hapus
            </Button>

          </Dialog.Trigger>
          <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content >
                <Dialog.Header> 
                  <Dialog.Title>Konfirmasi Hapus</Dialog.Title>
                </Dialog.Header>
                <Dialog.Body>
                  <Text>
                    Apakah Anda yakin hapus data {item.namaKaryawan} ?
                  </Text>
                </Dialog.Body>
                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button vanriant ="outline" >Batal</Button>
                       </Dialog.ActionTrigger>
                    <Button 
                          bgColor = "red.500"
                          onClick={() => {handleHapus(item.idKaryawan);}}
                          >
                            Hapus</Button>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>


</Dialog.Root>
          </Table.Row>
        ))}
      </Table.Body>
     </Table.Root>

        {/* <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button margin="2px" bgColor = "red.400">
              Hapus
            </Button>
          </Dialog.Trigger>
          <Portal>
            <Dialog.Backdrop />
            <Dialog.Posisioner>
              <Dialog.Content>
                <Dialog.Header> 
                  <Dialog.Ttitle>Konfirmasi Hapus</Dialog.Ttitle>
                </Dialog.Header>
                <Dialog.Body>
                  <Text>
                    Apakah Anda yakin hapus data {item.nama} ?
                  </Text>
                </Dialog.Body>
                <Dialog.Footer>
                  <Dialog.ActionTrigger asChild>
                    <Button bgColor = "red.500">Hapus</Button>
                  </Dialog.ActionTrigger>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Posisioner>
          </Portal>
        </Dialog.Root> */}

    </>
  );
};

export default Karyawan;
