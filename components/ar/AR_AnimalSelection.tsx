"use client";
import AR_Context from "@/contexts/AR_Context";
import useAR from "@/hooks/useAR";
import { AR_Animal } from "@/types/AR_Type";
import { useContext, useEffect, useState } from "react";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
  } from "@/components/ui/command"
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from "@/components/ui/popover"
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AR_AnimalSelection() {

    const context = useContext(AR_Context);

    if(!context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    const { ar_animal, setAR_Animal } = context;

    const [ar_animals, setAR_Animals] = useState<AR_Animal[]>([]);
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("");

    const {getArAnimals} = useAR();



    useEffect(() => {
        const fetchData = async () => {
            const data = await getArAnimals();
            setAR_Animals(data);
            console.log(data);
            
        };
        fetchData();
    }, []);


    return (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-[300px] justify-between text-2xl font-bold p-6 shadow-lg"
            >
              {value
                ? ar_animals.find((animal) => animal.name === value)?.name
                : "Select an animal"}
              <ChevronsUpDown className="opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[200px] p-0">
            <Command>
              <CommandInput placeholder="Search animal..." className="h-15 tex-xl" />
              <CommandList>
                <CommandEmpty>No Animal Found.</CommandEmpty>
                <CommandGroup>
                  {ar_animals.map((animal) => (
                    <CommandItem
                      key={animal.id}
                      value={animal.name}
                      className="text-2xl p-4"
                      onSelect={(currentValue) => {
                        setValue(currentValue === value ? "" : currentValue)
                        setAR_Animal(currentValue === value ? { id: 0, name: "", modelURL: "" } : animal)
                        setOpen(false)
                      }}
                    >
                      {animal.name}
                      <Check
                        className={cn(
                          "ml-auto text-2xl",
                          value === animal.name ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      );
};
