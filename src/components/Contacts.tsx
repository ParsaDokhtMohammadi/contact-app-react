import { useState } from "react"
import type { contactType } from "../types/Contact.type"
import ContactsList from "./ContactsList"
import { inputs } from "../constants/inputs"
import {v4 as uuidv4} from "uuid"



const Contacts = () => {
    const [contacts , setContacts] = useState<Array<contactType>>([])
    const [alert , setAlert] = useState<string>("")
    const [contact , setContact] = useState<contactType>({
        id:"",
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
        if(!contact.email||!contact.lastName||!contact.name||!contact.phone){
            setAlert("enter valid data!")
            return
        }
        setAlert("")
        const newContact = {...contact , id:uuidv4()}
        setContacts(contacts=>([...contacts,newContact]))
        setContact({id:"",name:"",email:"",phone:"",lastName:""})
    }
    return (
        <div>
            <div>
                {inputs.map((i)=>(<input key={i.id} type={i.type} name={i.name} placeholder={i.placeHolder} value={contact[i.name]} onChange={changeHandler}></input>))}
                <button onClick={addHandler}>add contact</button>
            </div>
            <div>{alert && <p>{alert}</p>}</div>
            <ContactsList contacts={contacts}/>
        </div>
    )

}

export default Contacts
