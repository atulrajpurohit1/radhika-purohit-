"use client";

import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type ContactFormValues = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
};

const initialValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<ContactFormValues>(initialValues);

  function handleChange(field: keyof ContactFormValues) {
    return (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValues(initialValues);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${formId}-first-name`} className="sr-only">
            First name
          </Label>
          <Input
            id={`${formId}-first-name`}
            required
            placeholder="First name *"
            value={values.firstName}
            onChange={handleChange("firstName")}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${formId}-last-name`} className="sr-only">
            Last name
          </Label>
          <Input
            id={`${formId}-last-name`}
            required
            placeholder="Last name *"
            value={values.lastName}
            onChange={handleChange("lastName")}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${formId}-phone`} className="sr-only">
            Phone
          </Label>
          <Input
            id={`${formId}-phone`}
            required
            type="tel"
            placeholder="Phone *"
            value={values.phone}
            onChange={handleChange("phone")}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${formId}-email`} className="sr-only">
            Email
          </Label>
          <Input
            id={`${formId}-email`}
            required
            type="email"
            placeholder="Email *"
            value={values.email}
            onChange={handleChange("email")}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${formId}-message`} className="sr-only">
          Message
        </Label>
        <Textarea
          id={`${formId}-message`}
          placeholder="How can I help you?"
          value={values.message}
          onChange={handleChange("message")}
          rows={4}
        />
      </div>
      <Button
        type="submit"
        className="w-fit rounded-full bg-brand-purple px-8 text-white hover:bg-brand-purple-dark"
      >
        Submit
      </Button>
    </form>
  );
}
