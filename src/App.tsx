import Wrapper from "./components/wrapper";
import Header from "./components/header/Header.tsx";
import {Route, Routes} from "react-router-dom";
import Home from "./components/home/Home.tsx";
import Footer from "./components/Footer/Footer.tsx";
import PoliciesPage from "./components/Policies/PoliciesPage.tsx";
import ContactsPage from "./components/Contacts/ContactsPage.tsx";
import ContactForm from "./components/ContactForm/ContactForm.tsx";
import Cookies from "./components/Cookies/Cookies.tsx";
import MobileHeader from "./components/header/MobileHeader.tsx";


function App() {

    return (
        <Wrapper>
            <Cookies/>
            <MobileHeader/>
            <Header/>
            <Routes>
                <Route path='/veloq' element={<Home/>}/>
                <Route path='/policies' element={<PoliciesPage/>}/>
                <Route path='/contacts' element={<ContactsPage/>}/>
                <Route path='/form' element={<ContactForm/>}/>
            </Routes>
            <ContactForm/>
            <Footer/>
        </Wrapper>

    )
}

export default App

