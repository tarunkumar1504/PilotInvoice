import React, { useEffect, useState } from 'react'
import axiosInstance from '../../utils/axiosInstances'
import { API_PATHS } from '../../utils/apipath'
import moment from 'moment'
import {useAuth} from '../../context/AuthContext'
import { useLocation, useNavigate } from 'react-router-dom'

const CreateInvoice = () => {

  const navigate = useNavigate()
  const location = useLocation()
  const {user} =useAuth()

  const [formData, setFormData] = useState(
    existingInvoice || {
      invoiceNumber  : "",
      invoiceDate : new Date().toISOString().split("T")[0],
      dueDate:"",
      billForm : {
        businessName : user?.businessName || "",
        email : user?.email || "",
        address : user?.address || "",
        phone : user?.phone || "",
      },
      billTo : {clientName:"" , email:"", address:"", phone:""},
      items : [{name:"", quantity:1, unitPrice:0, taxPercent:0}],
      notes:"",
      paymentTerms:"Net 15",
    }
  )

  const [loading, setLoading] = useState(false)
  const [isGeneratingNumber, setIsGeneratingNumber] = useState(!existingInvoice)

  useEffect(()=>{
    const aiData = location.state?.aiData;
    if(aiData){
      setFormData(prev=>({
        ...prev,
        billTo:{
          clientName:aiData.clientName || '',
          email:aiData.email || '',
          address:aiData.address || '',
          phone:''
        },
        items: aiData.items || [{name:"", quantity : 1, unitPrice:0 , taxPercent : 0 }],
      }))
    }

    if(existingInvoice){
      setFormData({
        ...existingInvoice,
        invoiceDate: moment(existingInvoice.invoiceDate).format("YYYY-MM-DD"),
        dueDate: moment(existingInvoice.dueDate).format("YYYY-MM-DD"),
      })
    }else{
      const generateNewInvoiceNumber = async () =>{
        setIsGeneratingNumber(true)

        try{
          const response = await axiosInstance.get(API_PATHS.INVOICE.GET_ALL_INVOICES)
          const invoices = response.data

          let maxNum =0 ;
          

        }
      }
    }

  })

  return (
    <div>
      CreateInvoice
    </div>
  )
}

export default CreateInvoice
