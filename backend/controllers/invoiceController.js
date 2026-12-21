const Invoice = require("../model/Invoice.js")

exports.createInvoice = async (req,res) =>{
    try{
        const user = req.user
        const {
            invoiceNumber,
            invoiceDate,
            dueDate,
            billFrom,
            billTo,
            items,
            notes,
            paymentTerms
        } = req.body

        let subtotal =0 
        let taxTotal =0
        items.forEach(item => {
            subtotal += item.unitPrice * item.quantity
            taxTotal += ((item.unitPrice * item.quantity) * (item.taxPercent || 0)) /100

        });
        const total = taxTotal + subtotal
        const invoice = new Invoice({
            user,
            invoiceNumber,
            invoiceDate,
            dueDate,
            billFrom,
            billTo,
            items,
            notes,
            paymentTerms,
            subtotal,
            taxTotal,
            total
        })

        await invoice.save()
        res.status(201).json(invoice)
        
    }catch(error){
        res.status(500)
        .json({message:"Error creating Invoices", error: error.message})
    }
}
exports.getInvoices = async (req,res) =>{
    try{
        const invoices = await Invoice.find({user: req.user.id}).populate("user","name email")
         res.json(invoices)
    }catch(error){
        res.status(500)
        .json({message:"Error fetching Invoices", error: error.message})
    }
}
exports.getInvoiceById = async (req,res) =>{
    try{
        const invoice = await Invoice.findById(req.params.id).populate("user","name email");
        if(!invoice) return res.status(404).json({message:"Invoice Not Found"}) 

        if(invoice.user.toString() !== req.user.id){
            return res.status(401).json({message: "Not Authorized"})
        }
        
        res.json(invoice)
    }catch(error){
        res.status(500)
        .json({message:"Error fetching Invoices", error:error.message})
    }
}
exports.updateInvoice = async (req,res) =>{
    try{
        const {
            invoiceNumber,
            invoiceDate,
            dueDate,
            billFrom,
            billTo,
            items,
            notes,
            paymentTerms,
            status

        } = req.body

    let subtotal =0 
    let taxTotal =0
    if(items && items.length > 0){
        items.forEach(item => {
            subtotal += item.unitPrice * item.quantity
            taxTotal += ((item.unitPrice * item.quantity) * (item.taxPercent || 0)) /100

        });
    }
     const total = taxTotal + subtotal

     const updateInvoice  = await Invoice.findByIdAndUpdate(
        req.params.id,
        {
            user,
            invoiceNumber,
            invoiceDate,
            dueDate,
            billFrom,
            billTo,
            items,
            notes,
            paymentTerms,
            subtotal,
            taxTotal,
            total 
        },
        {new:true}
     )

     if(!updateInvoice) return res.status(404).json({message:"Invoice not FOUND "})

        res.json(updateInvoice)

    }catch(error){
        res.status(500)
        .json({message:"Error updating Invoices", error:error.message})
    }
}
exports.deleteInvoice = async (req,res) =>{
    try{
        const invoice = await Invoice.findByIdAndDelete(req.params.id);
        if(!invoice) return res.status(404).json({message:"Invoice Not Found"}) 
        res.json({message:"Invoice Deleted"})
    }catch(error){
        res.status(500)
        .json({message:"Error deleting Invoices", error:error.message})
    }
}