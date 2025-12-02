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
        .create(newPersonObject)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson));
          setNewName('');
          setNewNumber('');

          setMessage(`Added${returnedPerson.name}`);
          setMessageType('success');
          setTimeout(()=>{
            setMessage(null);
          },5000);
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


/* Ejercicio telefonico part 2 
    { name: 'Arto Hellas', number: '55-44556699', id: 1 },
    { name: 'Ada Lovelace', number: '55-77889944', id: 2 },
    { name: 'Dan Abramov', number: '55-33221166', id: 3 },
    { name: 'Mary Poppendieck', number: '55-44112233', id: 4 },
*/ 



/* Ejercicio Course 
import Course from './Course.jsx';

const App = () => {
  const courses = [
    {
      id: 1,
      name: 'Half Stack application development',
      parts: [
        { name: 'Fundamentals of React', exercises: 10, id: 1 },
        { name: 'Using props to pass data', exercises: 7, id: 2 },
        { name: 'State of a component', exercises: 14, id: 3 },
        { name: 'Redux', exercises: 11, id: 4 }
      ]
    },
    {
      id: 2,
      name: 'Node.js',
      parts: [
        { name: 'Routing', exercises: 3, id: 1 },
        { name: 'Middlewares', exercises: 7, id: 2 },
      ]
    }
  ];

  return (
    <div>
      {courses.map(course => (
        <Course key={course.id} course={course} />
      ))}
    </div>
  );
};

export default App;
*/

/* ejercicio anecdota part 1
import { useState } from 'react'

const Button=({onClick,text})=>(<button onClick ={onClick}>{text}</button>)

function GetRandomInt(max){
  return Math.floor(Math.random() * max);
}

function GetMostVotedIndex(votes){
  let maxVotes = -1;
  let maxIndex = 0; 

  for(let i = 0; i < votes.length; i++){
    if(votes[i] > maxVotes){
      maxVotes = votes[i]
      maxIndex = i; 
    }
  }
  return maxIndex; 
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected,setSelected] = useState(0)

  const [votes,setVotes] = useState(Array(anecdotes.length).fill(0));

  const nextAnecdote = () => {
    const randomIndex = GetRandomInt(anecdotes.length)
    setSelected(randomIndex)
  }

  const handleVote = () =>{
    const newVotes = [...votes]; 
    newVotes[selected] += 1; 
    setVotes(newVotes);
  }

  const mostVotedIndex = GetMostVotedIndex(votes);

  return (
    <div>
      <h2>Anecdote of the day</h2>
      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>

      <Button onClick={handleVote} text="vote"/>
      <Button onClick={nextAnecdote} text="next anecdote"/>

      <h2>Anecdote with most votes</h2>
      <p>{anecdotes[mostVotedIndex]}</p>
      <p>has {votes[mostVotedIndex]} votes</p>
    </div>
  )
}

export default App
*/






/* Ejercicio UNICAFE
import { useState } from 'react'

const Button=({onClick,text}) =>(<button onClick ={onClick}>{text}</button>)

const StatisticLine = ({text,value}) =>{
  return(
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  );
}

 const Statics =({good,neutral,bad})=>{
    const total = good + neutral + bad; 

    if (total === 0) {
      return <p>No feedback given</p>;
    }

    let average = 0;
    if(total !== 0){
      average = (good * 1 + bad * -1) / total;
    }

    let positive = 0; 
    if(total !== 0){
      positive = (good/total) * 100;
    }

    return(
      <div>
        <h2>Statistics</h2>
        <table>
          <tbody>
            <StatisticLine text="good" value={good}/>
            <StatisticLine text="neutral" value={neutral}/>
            <StatisticLine text="bad" value={bad}/>
            <StatisticLine text="total" value={total}/>
            <StatisticLine text="average" value={average.toFixed(1)} />
            <StatisticLine text="positive" value={positive.toFixed(1) + " %"} />
          </tbody>
        </table>
      </div>
    );

  };

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  return (
    <div>
      <h1> Give feedback </h1>
      <Button onClick={()=>setGood(good + 1)} text='good'/>
      <Button onClick={()=>setNeutral(neutral + 1)} text='neutral' />
      <Button onClick={()=>setBad(bad + 1)} text='bad' />
      
      <Statics good={good} neutral={neutral} bad={bad}/>
     
    </div>
  )
}

export default App

*/

