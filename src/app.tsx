import { useState, useEffect } from 'react'
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";


import 'primereact/resources/themes/lara-light-cyan/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';


import './app.css'
import axios from 'axios'

interface Artwork {
  
  title: string;
  place_of_origin: string;
  artist_display: string;
  inscriptions: string;
  date_start: number;
   date_end: number;

}

interface ArtApiResponse {
  data: Artwork[];
}

export function App() {
 const [data, setData] = useState<Artwork[]>([]);
 const [selectedRows, setSelectedRows] = useState<Artwork[]>([]);
 const [first, setFirst] = useState(0);


 const [page, setPage] = useState(1);
const rows = 12;

const onPageChange = (e: any) => {
  setFirst(e.first);
  setPage(e.page + 1); 
};



useEffect(() => {
  axios
    .get<ArtApiResponse>(
      `https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rows}`
    )
    .then((response) => {
      setData(response.data.data);
    })
    .catch((error: Error) => {
      console.error('Error fetching data:', error);
    });
}, [page]);


  return (
    <>
     <div>
    <DataTable 
     value={data}
  paginator
  lazy
  rows={12}
  first={first}
  totalRecords={130023}
  onPage={onPageChange}
   selection={selectedRows}
 onSelectionChange={(e) => setSelectedRows(e.value as Artwork[])}
  selectionMode="multiple"
  dataKey="id"
  
 
  
  >
  
    <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
    <Column field="title" header="Title" />
     
  <Column field="place_of_origin" header="Place of Origin" />
  <Column field="artist_display" header="Artist" />
  <Column field="inscriptions" header="Inscriptions" />
  <Column field="date_start" header="Start Date" />
  <Column field="date_end" header="End Date" />
    </DataTable>
  </div>
      
    </>
  )
}
