import { Component } from 'react'
import { Container, Row, Col, Card, ButtonGroup, Button } from 'react-bootstrap'
import fantasy from '../data/fantasy.json'

// fuori dal componente: non cambiano mai
const ordinamenti = [
    { id: 'alfabetico', label: 'Ordine Alfabetico' },
    { id: 'crescente', label: 'Prezzo Crescente' },
    { id: 'decrescente', label: 'Prezzo Decrescente' },
]

const euro = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
});

class Books extends Component {
    state = {
        ordine: 'alfabetico', // stato iniziale

    };

    cambiaOrdine = (nuovoOrdine) => {
        this.setState({ ordine: nuovoOrdine })
    };

    libriOrdinati = () => {
        const { ordine } = this.state
        const copia = [...fantasy]

        if (ordine === 'crescente') {
            return copia.sort((a, b) => a.price - b.price)
        }
        if (ordine === 'decrescente') {
            return copia.sort((a, b) => b.price - a.price)
        }
        return copia.sort((a, b) => a.title.localeCompare(b.title, 'it'))
    };

    render() {
        return (
            <Container>
                <ButtonGroup className="mb-3">
                    {ordinamenti.map((o) => (
                        <Button
                            key={o.id}
                            size="sm"
                            variant={this.state.ordine === o.id ? 'dark' : 'outline-dark'}
                            onClick={() => this.cambiaOrdine(o.id)}
                        >
                            {o.label}
                        </Button>
                    ))}
                </ButtonGroup>

                <Row xs={1} sm={2} md={3} lg={4} className="g-3">
                    {this.libriOrdinati().map((libro) => (
                        <Col key={libro.asin}>
                            <Card className="h-100">
                                <Card.Img
                                    variant="top"
                                    src={libro.img}
                                    alt={libro.title}
                                    style={{ height: 350, objectFit: 'cover' }}
                                />
                                <Card.Body>
                                    <Card.Title className="fs-6 fw-normal">{libro.title}</Card.Title>
                                    <Card.Text className="small">{euro.format(libro.price)}</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))};
                </Row>
            </Container>
        );
    };
};

export default Books