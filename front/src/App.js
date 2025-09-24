import React, {useState, useEffect} from "react";
import Axios from "axios";
import {
  Routes,
  Route
} from "react-router-dom";
import TitleLayout from "./Layout/TitleLayout";
import SideLayout from "./Layout/SideLayout";
import ContentLayout from "./Layout/ContentLayout";
import Menu from "./Component/Menu";
import Box from '@mui/material/Box';

import MainPage from "./Page/MainPage";
import ManagementPage from "./Page/ManagementPage";

function App() {
  //Get Menu
  const [menuItem, setMenuItem] = useState([]);
  useEffect(() => {
    Axios.get('http://localhost:8000/api/get/menu').then((res) => {
      setMenuItem(res.data);
    })
  }, [])

  return <>
  <TitleLayout title="미니 프로젝트"></TitleLayout>
  <Box sx={{ display: 'flex'}}>
    <SideLayout>
      <Menu datas={menuItem} />
    </SideLayout>
    <ContentLayout>
      <Routes>
        <Route index element={<MainPage/>} />
        <Route path="/management" element={<ManagementPage/>} />
      </Routes>
    </ContentLayout>
  </Box>
  </>
  
}

export default App;
