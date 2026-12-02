import { Form } from 'react-bootstrap'

const fascePrezzo = [
  { value: '', label: 'Tutti' },
  { value: '10', label: 'Fino a 10 €' },
  { value: '15', label: 'Fino a 15 €' },
  { value: '20', label: 'Fino a 20 €' },
]

const Select = ({ value, onChange }) => (
  <Form.Group controlId="prezzo">
    <Form.Label>Prezzo massimo</Form.Label>
    <Form.Select
      name="prezzoMax" // deve coincidere con la chiave nello state di Books
      value={value}
      onChange={onChange}
    >
      {fascePrezzo.map((f) => (
        <option key={f.label} value={f.value}>
          {f.label}
        </option>
      ))}
    </Form.Select>
  </Form.Group>
)

export default Select