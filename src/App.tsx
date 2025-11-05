
import { useState } from 'react'
import './App.css'
import ProfileCard from './components/ProfileCard'
import type { ClientType } from './types/ClientType'
const clientsArray: ClientType[] = [{
  id: 1,
  name: "Sophia",
  role: "Software Engineer",
  description: "Software Engineer specializing in AI development and cloud architecture.",
  image: "https://placehold.co/600x400",
  views: Math.floor(Math.random() * 10000),
  comments: Math.floor(Math.random() * 10000),
  profileUrl: ""
},
{
  id: 2,
  name: "Aiza",
  role: "Designer",
  description: "Creative designer focus for user experience and brand identity.",
  image: "https://placehold.co/600x400",
  views: Math.floor(Math.random() * 10000),
  comments: Math.floor(Math.random() * 10000),
  profileUrl: ""
},
{
  id: 3,
  name: "Liam",
  role: "Developer",
  description: "Project lead with a passion of sustainable initiative and team collaboration.",
  image: "https://placehold.co/600x400",
  views: Math.floor(Math.random() * 10000),
  comments: Math.floor(Math.random() * 10000),
  profileUrl: ""
}]
function App() {
  const [clients, setClients] = useState<ClientType[]>(clientsArray);

  const addClient = () => {
    const newClient: ClientType = {
      id: clients.length + 1,
      name: "New Client " + (clients.length + 1),
      description: "Description for the new client" + (clients.length + 1),
      image: "https://placehold.co/600x400",
      role: "New Role",
      views: Math.floor(Math.random() * 10000),
      comments: Math.floor(Math.random() * 500),
      profileUrl: ""
    }
    setClients([newClient, ...clients])
  }

  const removeClient = (id: number) => {
    setClients((prev) => prev.filter((c) => c.id !== id))
  }
  return (
    <>
      <div className=' flex flex-wrap justify-around gap-4'>
        {clients.map((c) =>
          <div>
            <ProfileCard key={c.id} clients={c} />
            <button onClick={() => removeClient(c.id)} className='bg-blue-500 text-white p-2 rounded'>Remove Client</button>

          </div>)}
        <div>
          <button onClick={addClient} className='bg-blue-500 text-white p-2 rounded'>Add at the beginning</button>
        </div>
      </div>

    </>
  )
}

export default App
