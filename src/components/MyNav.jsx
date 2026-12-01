import { Navbar, Nav, Container } from 'react-bootstrap'

const links = ['Home', 'About', 'Browse']

const MyNav = () => (
  <Navbar expand="md" bg="dark" data-bs-theme="dark" sticky="top">
    <Container>
      <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" />
      <Navbar.Collapse id="main-nav">
        <Nav className="me-auto">
          {links.map((link) => (
            <Nav.Link key={link} href="#">
              {link}
            </Nav.Link>
          ))}
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNav