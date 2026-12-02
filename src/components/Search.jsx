import { Form } from 'react-bootstrap'

const Search = ({ value, onChange }) => (
  <Form.Group controlId="cerca">
    <Form.Label>Cerca un libro</Form.Label>
    <Form.Control
      type="search"
      name="titolo" // deve coincidere con la chiave nello state di Books
      placeholder="Titolo..."
      value={value}
      onChange={onChange}
    />
  </Form.Group>
)

export default Search