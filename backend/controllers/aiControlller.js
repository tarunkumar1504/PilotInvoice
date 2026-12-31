const {GoogleGenAI} = require("@google/genai")
const Invoice =require('../model/Invoice')

const ai =  new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY})

const parseInvoiceFromText = async (req,res)=>{
    const {text} = req.body

    if(!text){
        return res.status(404).json({message:"Text is Required"})
    }
    try{
        const prompt  = ` You are an expert invoice Data Extraction AI . Analyze the following text and extract the relevant information to create an Invoice. The output must be a valid JSON object.
        The JSON object should have following structure:{
        "clientName":"String",
        "email":"String(if available)",
        "address":"String(if available)",
        "items":[
        {
        "name":"String",
        "quantity":"Number",
        "unitPrice":"Number",
        }
        ]}
        here is the text to parse : 
        ------TEXT START------
        ${text}
        ------TEXT END------

        Extract the data and extract only JSON object
        `
        const response  = await ai.models.generateContent({
            model:"gemini-3.8-flash",
            contents:prompt,
        })

        const responseText = response.text

        if(typeof responseText !== 'string'){
            if(typeof response.text === 'function'){
                responseText=response.text()
            }else{
                throw new Error('Could not extract text from AI response')
            }
        }

        const clearedText = responseText.replace(/```json/g,'').replace(/```/g,'').trim()
        const parsedData = json.parse(clearedText)

    }catch(error){
        console.error("Error Parsing INvoice with AI", error)
        res.status(500).json({message:"Failed to parse invoice data from text ", deatils:error.message})

    }
}

const generateReminderEmail =  async (req,res) =>{
    const {invoiceId} = req.body
    if(!invoiceId) return res.status(400).json({message:"Invoice Id is Required"})
    try{
        const invoice = await Invoice.findById(invoiceId)
        if(!invoice)    return res.status(404).json({message:"Invoice Not FOUND"})
        
        const prompt = `
        You are a professional and polite accounting assitant. Write a friendly reminder email to client about a overdue or upcoming invoice payment. 

        use the following details to personalize the email : 
        - Client Name : ${invoice.billTo.clientName},
        - Invoice NUmber : ${invoice.invoiceNumber},
        - Amount Due  : ${invoice.total.toFixed(2)},
        - Due Date : ${new Date(invoice.dueDate).toLocaleDateString()}

        The tone should be friendly but clear. keep it concise. Startthe email wth "Subject:".

        `
    
    const response  = await ai.models.generateContent({
            model:"gemini-3.8-flash",
            contents:prompt,
        })
    res.status(200).json({reminderText : response.text})

    }catch(error){
        console.error("Error Generating Reminders with AI", error)
        res.status(500).json({message:"Failed to Generating Reminders from text ", deatils:error.message})

    }
}
const getDashboardSummary =  async (req,res) =>{
    try{
        const invoices = await Invoice.find({user : req.user._id})

        if(invoices.length===0){
            return res.status(200).json({insights : ["No invoice data available for generating insights"]})
        }   
        const totalInvoices = invoices.length
        const paidInvoices = invoices.filter(inv => inv.status === 'Paid')
        const unpaidInvoices = invoices.filter(inv => inv.status !== 'Paid')
        const totalRevenue = paidInvoices.reduce((acc,inv)=> acc+inv.total,0)
        const totalOutstanding = unpaidInvoices.reduce((acc,inv)=> acc+inv.total,0)

        const dataSummary = `
        - Total Number of Invoices : ${totalInvoices}
        - Total Paid Invoices : ₹${paidInvoices.length}
        - Total Unpaid/Pending Invoices : ₹${unpaidInvoices.length}
        - Total Revenue from Paid Invoices : ₹${totalRevenue.toFixed(2)}
        - Total Outstanding Payment from unpaid Invoices : ₹${totalOutstanding.toFixed(2)}
        - Recent Invoices( last 5 ): ${invoices.slice(0,5).map(inv=> `Invoice #${inv.invoiceNumber} for ${inv.total.toFixed(2)} with status ${inv.status}`).join(',')}
        `

        const prompt = `
      You are a friendly and insightful financial analyst for a small business owner.
      Based on the following summary of their invoice data, provide 2-3 concise and actionable insights.
      Each insight should be a short string in a JSON array.
      The insights should be encouraging and helpful. Do not just repeat the data.
      For example, if there is a high outstanding amount, suggest sending reminders. If revenue is high, be encouraging.

      Data Summary:
      ${dataSummary}

      Return your response as a valid JSON object with a single key "insights" which is an array of strings.
      Example format: { "insights": ["Your revenue is looking strong this month!", "You have 5 overdue invoices. Consider sending reminders to get paid faster."] }
    `;

    const response = await ai.models.generateContent({
      model: "models/gemini-2.5-flash",
      contents: prompt,
    });

    const responseText = response.text;
    const cleanedJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(cleanedJson);

    res.status(200).json(parsedData);
    
    }catch(error){
        console.error("Error Dashboard Summary with AI", error)
        res.status(500).json({message:"Failed to Dashboard Summary from text ", deatils:error.message})

    }
}


module.exports = {parseInvoiceFromText, generateReminderEmail , getDashboardSummary}
