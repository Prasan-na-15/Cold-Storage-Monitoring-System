import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";

import { addProduct } from "../services/api";

function AddProductModal({ open, onClose, refresh }) {

  const [form, setForm] = useState({
    productName: "",
    quantity: "",
    unit: "Kg",
    storageDate: "",
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async () => {

    try {

      await addProduct(form);

      refresh();

      onClose();

      setForm({
        productName: "",
        quantity: "",
        unit: "Kg",
        storageDate: "",
      });

    } catch (err) {

      alert("Unable to add product.");

      console.log(err);

    }

  };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
    >

      <DialogTitle>

        Add Product

      </DialogTitle>

      <DialogContent>

        <TextField
          fullWidth
          margin="normal"
          label="Product Name"
          name="productName"
          value={form.productName}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Quantity"
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
        />

        <TextField
          select
          fullWidth
          margin="normal"
          label="Unit"
          name="unit"
          value={form.unit}
          onChange={handleChange}
        >

          <MenuItem value="Kg">Kg</MenuItem>

          <MenuItem value="Litres">Litres</MenuItem>

          <MenuItem value="Boxes">Boxes</MenuItem>

          <MenuItem value="Packets">Packets</MenuItem>

        </TextField>

        <TextField
          fullWidth
          margin="normal"
          type="date"
          name="storageDate"
          value={form.storageDate}
          onChange={handleChange}
          InputLabelProps={{
            shrink: true,
          }}
        />

      </DialogContent>

      <DialogActions>

        <Button
          onClick={onClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          Save
        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default AddProductModal;