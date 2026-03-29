let InvoicePDFDocument;
try {
  InvoicePDFDocument = require("pdfkit");
} catch (err) {
  console.warn("pdfkit is not installed. PDF export will be unavailable.");
}
const invoiceModel = require("../models/invoiceModel");

exports.createInvoice = async (req, res) => {
  try {
    let { invoice_number, project_id, client_id, amount, status, issued_date, due_date, notes } = req.body;
    if (!project_id || !client_id) return res.status(400).json({ message: "Mandatory fields missing" });

    if (!invoice_number) {
      const latest = await invoiceModel.getLatestInvoice();
      const nextNumber = latest ? Number((latest.id || 0) + 1) : 1;
      invoice_number = `INV-${String(nextNumber).padStart(4, "0")}`;
    }

    const newStatus = status || "Pending";

    const result = await invoiceModel.createInvoice({ invoice_number, project_id, client_id, amount, status: newStatus, issued_date, due_date, notes });
    res.status(201).json({ message: "Invoice created", invoiceId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllInvoices = async (req, res) => {
  try {
    const invoices = await invoiceModel.getAllInvoices();
    res.status(200).json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInvoiceById = async (req, res) => {
  try {
    const invoice = await invoiceModel.getInvoiceById(req.params.invoiceId);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    res.status(200).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateInvoice = async (req, res) => {
  try {
    const { invoice_number, project_id, client_id, amount, status, issued_date, due_date, notes } = req.body;
    await invoiceModel.updateInvoice(req.params.invoiceId, { invoice_number, project_id, client_id, amount, status, issued_date, due_date, notes });
    res.status(200).json({ message: "Invoice updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateInvoiceStatus = async (req, res) => {
  try {
    await invoiceModel.updateInvoiceStatus(req.params.invoiceId, req.body.status);
    res.status(200).json({ message: "Status updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.generateInvoicePDF = async (req, res) => {
  try {
    const invoiceId = req.params.invoiceId;

    const invoice = await invoiceModel.getInvoiceDetails(invoiceId);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    if (!invoice.project_id || !invoice.client_id) {
      return res.status(400).json({ message: "Invoice is missing project/client link" });
    }

    if (!InvoicePDFDocument) {
      return res.status(500).json({ message: "pdfkit is not installed. Run npm install pdfkit" });
    }

    // Subtotal/tax/total support fallback
    const taxRate = Number(invoice.tax_rate || 0);
    const subtotal = Number(invoice.subtotal || invoice.amount || 0);
    const tax = Number(invoice.tax || ((subtotal * taxRate) / 100));
    const total = Number(invoice.amount || subtotal + tax);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=invoice-${invoice.invoice_number || invoiceId}.pdf`);

    const doc = new InvoicePDFDocument({ size: "A4", margin: 50 });
    doc.pipe(res);

    doc.fontSize(20).text("Invoice", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Invoice Number: ${invoice.invoice_number || "N/A"}`);
    doc.text(`Date: ${invoice.issued_date ? new Date(invoice.issued_date).toLocaleDateString() : "N/A"}`);
    doc.text(`Due Date: ${invoice.due_date ? new Date(invoice.due_date).toLocaleDateString() : "N/A"}`);
    doc.text(`Status: ${invoice.status || "Pending"}`);
    doc.moveDown();

    doc.fontSize(14).text("Company:");
    doc.fontSize(12).text("Your Company Name");
    doc.text("Address line 1");
    doc.text("Address line 2");
    doc.moveDown();

    doc.fontSize(14).text("Bill To:");
    doc.fontSize(12).text(invoice.client_name || invoice.company_name || "Client");
    if (invoice.client_contact) doc.text(invoice.client_contact);
    if (invoice.client_email) doc.text(invoice.client_email);
    if (invoice.client_phone) doc.text(invoice.client_phone);
    if (invoice.client_address) doc.text(invoice.client_address);
    doc.moveDown();

    doc.fontSize(14).text("Project:");
    doc.fontSize(12).text(invoice.project_name || "-" );
    doc.moveDown();

    doc.fontSize(12).text("Line Items:");
    doc.moveDown(0.5);

    const items = invoice.items || [{ description: invoice.notes || "Service", quantity: 1, price: subtotal, total: subtotal }];

    const itemTableTop = doc.y;
    doc.fontSize(10);
    doc.text("Description", 50, itemTableTop);
    doc.text("Qty", 300, itemTableTop, { width: 50, align: "right" });
    doc.text("Price", 360, itemTableTop, { width: 70, align: "right" });
    doc.text("Total", 440, itemTableTop, { width: 80, align: "right" });
    doc.moveDown();

    items.forEach((item) => {
      doc.text(item.description || "Item", 50);
      doc.text(item.quantity || 1, 300, undefined, { width: 50, align: "right" });
      doc.text(item.price?.toFixed?.(2) || Number(item.price || 0).toFixed(2), 360, undefined, { width: 70, align: "right" });
      const lineTotal = Number(item.total || (item.quantity || 1) * (item.price || subtotal));
      doc.text(lineTotal.toFixed(2), 440, undefined, { width: 80, align: "right" });
      doc.moveDown(0.5);
    });

    doc.moveDown();
    doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, { align: "right" });
    doc.text(`Tax: ₹${tax.toFixed(2)}`, { align: "right" });
    doc.text(`Total: ₹${total.toFixed(2)}`, { align: "right" });

    doc.end();
  } catch (error) {
    console.error("generateInvoicePDF error", error);
    res.status(500).json({ message: error.message });
  }
};

exports.deleteInvoice = async (req, res) => {
  try {
    await invoiceModel.deleteInvoice(req.params.invoiceId);
    res.status(200).json({ message: "Invoice deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};