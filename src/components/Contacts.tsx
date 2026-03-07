import { useState } from "react"
import type { contactType } from "../types/Contact.type"
import ContactsList from "./ContactsList"



const Contacts = () => {
    const [contacts , setContacts] = useState<Array<contactType>>([])
    const [contact , setContact] = useState<contactType>({
        name:"",
        lastName:"",
        email:"",
        phone:""
    })

    const changeHandler = (e:any) => {
        const name = e.target.name
        const value = e.target.value
        setContact(contact=>({...contact,[name]:value}))
    }
    const addHandler = () => {
        setContacts(contacts=>([...contacts,contact]))
        setContact({name:"",email:"",phone:"",lastName:""})
    }
    return (
        <div>
            <div>
                <input type="text" name="name"  placeholder="name" value={contact.name}  onChange={changeHandler}/>
                <input type="text" name="lastName" placeholder="last name" value={contact.lastName}  onChange={changeHandler}/>
                <input type="email" name="email" placeholder="email" value={contact.email} onChange={changeHandler}/>
                <input type="number" name="phone" placeholder="phone number" value={contact.phone} onChange={changeHandler}/>
                <button onClick={addHandler}>add contact</button>
            </div>
            <ContactsList contacts={contacts}/>
        </div>
    )

}

export default Contacts
