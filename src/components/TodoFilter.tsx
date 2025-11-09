import { Button, ButtonGroup, Box } from "@mui/material";

interface Props {
    current: "all" | "done" | "notdone";
    onChange: (filter: "all" | "done" | "notdone") => void;
}

const TodoFilter = ({ current, onChange }: Props) => {
    return (
        <Box mb={2} display="flex" justifyContent="center">
            <ButtonGroup>
                <Button
                    variant={current === "all" ? "contained" : "outlined"}
                    onClick={() => onChange("all")}>
                        All
                </Button>
                <Button
                    variant={current === "done" ? "contained" : "outlined"}
                    onClick={() => onChange("done")}
                >
                    Done
                </Button>
                <Button
                    variant={current === "notdone" ? "contained" : "outlined"}
                    onClick={() => onChange("notdone")}
                >
                    Not done
                </Button>
            </ButtonGroup>
        </Box>
    );
};

export default TodoFilter;