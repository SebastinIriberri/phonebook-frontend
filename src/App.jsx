import { useState,useEffect, use } from 'react';
import personService from './services/persons';
import './index.css'

const Filter = ({ filter, onFilterChange }) => {
  return (
    <div>
      filter shown with:{' '}
      <input value={filter} onChange={onFilterChange} />
    </div>
  );
};

const PersonForm = ({ onSubmit, newName, newNumber, onNameChange, onNumberChange }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name:{' '}
        <input value={newName} onChange={onNameChange} />
      </div>

      <div>
        number:{' '}
        <input value={newNumber} onChange={onNumberChange} />
      </div>

      <div>
        <button type="submit">add</button>
      </div>
    </form>
  );
};

const Persons = ({ persons, onDelete }) => {
  return (
    <ul>
      {persons.map(person => (
        <li key={person.id}>
          {person.name} {person.number}{' '}
          <button onClick={() => onDelete(person.id, person.name)}>
            delete
          </button>
        </li>
      ))}
    </ul>
  );
};

const Notification = ({ message, type})=>{
  if( message === null){
    return null; 
  }
  return(
    <div className={`notification ${type}`}>
      {message}
    </div>
  );
}

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [filter, setFilter] = useState('');

  const[message,setMessage] = useState(null);
  const[messageType,setMessageType] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
   personService
    .getAll()
    .then(initialPersons => {
      setPersons(initialPersons);
    });
  }, []);


  let personsToShow;

  if (filter === '') {
    personsToShow = persons;
  } else {
    personsToShow = persons.filter(person =>
      person.name.toLowerCase().includes(filter.toLowerCase())
    );
  }

  const addPerson = (event) => {
  event.preventDefault();

  const personsNames = persons.map(person => person.name);

  if (personsNames.includes(newName)) {
    alert(`${newName} is already added to phonebook`);
    return;
  }

  const newPersonObject = {
    name: newName,
    number: newNumber,
  };

  personService
    .create(newPersonObject)      // ✅ aquí usamos newPersonObject
    .then(returnedPerson => {
      setPersons(persons.concat(returnedPerson));
      setNewName('');
      setNewNumber('');
      setErrorMessage(null);
    })
    .catch(error => {
      console.log(error.response?.data?.error || error.message);
      setErrorMessage(error.response?.data?.error || 'Error creating person');
      setTimeout(() => setErrorMessage(null), 5000);
    });
};

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value);
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const handleDeletePerson = (id, name) => {
  const confirmDelete = window.confirm(`Delete ${name} ?`);

  if (!confirmDelete) {
    return;
  }

  personService
    .remove(id)
    .then(() => {
    setPersons(prev => prev.filter(person => person.id !== id));
    setMessage(`Deleted ${name}`);
    setMessageType('success');

    setTimeout(() => {
      setMessage(null);
    }, 5000);
  })
  .catch(error => {
    console.error('Error deleting person:', error);

    setMessage(`Information of ${name} has already been removed from server`);
    setMessageType('error');

    setPersons(prev => prev.filter(person => person.id !== id));

    setTimeout(() => {
      setMessage(null);
    }, 5000);
  });
};

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} type={messageType}/>

      {errorMessage && (
      <div style={{ color: 'red', background: '#fdd', padding: '10px', marginBottom: '10px' }}>
        {errorMessage}
      </div>
      )}

      <Filter filter={filter} onFilterChange={handleFilterChange} />

      <h3>Add new</h3>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        newNumber={newNumber}
        onNameChange={handleNameChange}
        onNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>
      <Persons persons={personsToShow} onDelete={handleDeletePerson}/>
    </div>
  );
};

export default App;

