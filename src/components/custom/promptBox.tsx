// import React from 'react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  // InputGroupInput,
  // InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { SendIcon } from "lucide-react"

const PromptBox = () => {
  return (
    <div className="flex w-full items-center justify-center mt-30">
      <div className="flex flex-col items-center justify-center gap-1">
        <h2 className="font-bold text-4xl">Describe your topic,we'll design the <span className="text-primary">PPT</span> slides! </h2>
        <p className="text-xl text-gray-500">Your design will be  saved as new  project</p>
        <InputGroup className="shadow-gray-500">

          <InputGroupTextarea placeholder="Describe you slides.." className="min-h-36" />
          <InputGroupAddon align={'block-end'}>
           

            <Select>
              <SelectTrigger className="w-full max-w-48">
                <SelectValue placeholder="Select No of Slides" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>No. Of Slides</SelectLabel>
                  <SelectItem value="4 to 6">4-6 Slides</SelectItem>
                  <SelectItem value="6 to 8">6-8 Slides</SelectItem>
                  <SelectItem value="8 to 12">8-12 Slides</SelectItem>
                  <SelectItem value="12 to 15">12-15 Slides</SelectItem>
                 
                </SelectGroup>
              </SelectContent>
            </Select>

             <InputGroupButton className="rounded-full ml-auto" size={"icon-sm"} variant={"default"}>
              {/* <ArrowUp className="" /> */}
              <SendIcon/>
            </InputGroupButton>

          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  )
}

export default PromptBox