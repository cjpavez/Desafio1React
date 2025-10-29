import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Navbar1({ estado, total }){
    return(
        <>
            <Navbar collapseOnSelect expand="lg" bg="dark" data-bs-theme="dark">
                <Container>
                    <Navbar.Brand href="#home">Pizzeria Mamma Mia</Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                        <Nav className='boxMenu'>
                            <Nav.Link href="#pricing">🍕 Home</Nav.Link>
                        </Nav>
                        {estado === 'logueado' ? 
                        <Nav>
                            <Nav className='boxMenu'>
                                <Nav.Link href="#features">🔓 Profile</Nav.Link>
                            </Nav>
                            <Nav className='boxMenu'>
                                <Nav.Link href="#features">🔒 Logout</Nav.Link>
                            </Nav>
                        </Nav>
                        :
                        <Nav>
                            <Nav className='boxMenu'>
                                <Nav.Link href="#features">🔐 Login</Nav.Link>
                            </Nav>                  
                            <Nav className='boxMenu'>
                                <Nav.Link href="#features">🔐 Register</Nav.Link>
                            </Nav>  
                        </Nav> 
                        }    
                                                                     
                    </Nav>
                    <Nav className='boxTotal'>
                        <Nav.Link href="#deets">🛒 Total: ${total}</Nav.Link>
                    </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    );
};

export default Navbar1;