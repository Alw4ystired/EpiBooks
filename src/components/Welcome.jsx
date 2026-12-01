import { Container } from 'react-bootstrap'

const Welcome = () => (
    <div className="bg-body-tertiary py-5 mb-4 text-center">
        <Container>
            <h1 className="fw-light">Benvenuti in EpiBooks!</h1>
            <p className="text-secondary mb-0">Il catalogo dei libri fantasy</p>
        </Container>
    </div>
)

export default Welcome