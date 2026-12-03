import { Component } from 'react'
import { Container, Row, Col, Card, ButtonGroup, Button, Form, Alert } from 'react-bootstrap'
import fantasy from '../data/fantasy.json'
import Search from './Search'
import Select from './Select'
import CommentArea from './CommentArea'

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
        filtri: { // filtro per prezzo e per titolo inizialmente vuoti
            titolo: '',
            prezzoMax: '',
        },
        selezionato: null, // libro cliccato (resta evidenziato anche a modale chiusa)
        mostraModale: false,
    }

    cambiaOrdine = (nuovoOrdine) => {
        this.setState({ ordine: nuovoOrdine })
    };

    // un solo handler per Search e Select: usa il name dell'input
    handleChange = (e) => {
        const { name, value } = e.target
        this.setState({
            filtri: { ...this.state.filtri, [name]: value },
        })
    }

    // invio con Enter: niente ricarica della pagina
    handleSubmit = (e) => {
        e.preventDefault()
    }

    libriOrdinati = () => {
        const { ordine, filtri } = this.state
        const testo = filtri.titolo.trim().toLowerCase()

        // filtro per titolo e prezzo
        const filtrati = fantasy.filter((libro) => {
            const titoloOk = libro.title.toLowerCase().includes(testo)
            const prezzoOk = filtri.prezzoMax === '' || libro.price <= Number(filtri.prezzoMax)
            return titoloOk && prezzoOk
        })

        // ordinamento
        if (ordine === 'crescente') {
            return filtrati.sort((a, b) => a.price - b.price)
        }
        if (ordine === 'decrescente') {
            return filtrati.sort((a, b) => b.price - a.price)
        }
        return filtrati.sort((a, b) => a.title.localeCompare(b.title, 'it'))
    }

    apriRecensioni = (libro) => {
        this.setState({ selezionato: libro, mostraModale: true })
    }

    chiudiRecensioni = () => {
        this.setState({ mostraModale: false })
    }

    render() {
        const libri = this.libriOrdinati()
        const { selezionato, mostraModale } = this.state

        return (
            <Container>
                <Form onSubmit={this.handleSubmit} className="mb-3">
                    <Row className="g-3">
                        <Col md={8}>
                            <Search
                                value={this.state.filtri.titolo}
                                onChange={this.handleChange}
                            />
                        </Col>
                        <Col md={4}>
                            <Select
                                value={this.state.filtri.prezzoMax}
                                onChange={this.handleChange}
                            />
                        </Col>
                    </Row>
                </Form>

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

                <p className="small text-secondary">
                    {libri.length} {libri.length === 1 ? 'libro trovato' : 'libri trovati'}
                </p>

                {libri.length === 0 && (
                    <Alert variant="light">Nessun libro corrisponde alla ricerca.</Alert>
                )}


                <Row xs={1} sm={2} md={3} lg={4} className="g-3">
                    {libri.map((libro) => {
                        const attivo = mostraModale && selezionato?.asin === libro.asin
                        return (
                            <Col key={libro.asin}>
                                <Card
                                    className={`h-100 ${attivo ? 'border-2' : ''}`}
                                    style={{
                                        cursor: 'pointer',
                                        borderColor: attivo ? '#8b1a1a' : undefined,
                                    }}
                                    onClick={() => this.apriRecensioni(libro)}
                                >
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
                        )
                    })}
                </Row>

                {/* key = asin: cambiando libro il componente si rimonta e rifà la GET */}
                {selezionato && (
                    <CommentArea
                        key={selezionato.asin}
                        libro={selezionato}
                        show={mostraModale}
                        onHide={this.chiudiRecensioni}
                    />
                )}
            </Container>
        );
    };
};

export default Books
