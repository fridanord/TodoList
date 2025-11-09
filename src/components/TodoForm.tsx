import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

interface Props {
  onAddTodo: (text: string) => void;
}

const TodoForm = ({ onAddTodo }: Props) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onAddTodo(input);
      setInput("");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} mb={2} display="flex" gap={1}>
      <TextField
        label="Add new Todo"
        variant="outlined"
        fullWidth
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Button
        type="submit"
        sx={{
          minWidth: 56,
          height: 56,
          background: "#ae00ffff",
          color: "#fff",
          borderRadius: "12px",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          backdropFilter: "blur(8px)",
          transition: "all 0.3s ease",
          "&:hover": {
            background: "rgba(144, 0, 255, 0.9)",
            color: "#ffffffff",
            boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
            transform: "translateY(-2px)",
          },
          "&.Mui-focusVisible": {
            outline: "none",
            boxShadow: "0 0 0 3px rgba(0,0,0,0.3)",
          },
          "&:active": {
            transform: "translateY(0)",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          },
        }}
      >
        <AddIcon />
      </Button>
    </Box>
  );
};

export default TodoForm;
