import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router';
import { useAppSelector } from '../../redux/hooks';

const MyNavbar = () => {
    const savedCount = useAppSelector((state) => state.saved.items.length);

	return (
		<Navbar  bg="dark" variant="dark" expand="lg" className="mb-4">
			<Container>
				<Navbar.Brand as={Link} to='/'>
					Spaceflight News
				</Navbar.Brand>
				<Navbar.Toggle aria-controls='basic-navbar-nav' />
				<Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
					<Nav>
						<Nav.Link as={Link} to='/'>
							Notizie
						</Nav.Link>
						<Nav.Link as={Link} to='/saved'>
							Salvate ({savedCount})
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default MyNavbar;