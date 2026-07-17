"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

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
        <Input
          required
          placeholder="First name *"
          value={values.firstName}
          onChange={handleChange("firstName")}
          aria-label="First name"
        />
        <Input
          required
          placeholder="Last name *"
          value={values.lastName}
          onChange={handleChange("lastName")}
          aria-label="Last name"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          required
          type="tel"
          placeholder="Phone *"
          value={values.phone}
          onChange={handleChange("phone")}
          aria-label="Phone"
        />
        <Input
          required
          type="email"
          placeholder="Email *"
          value={values.email}
          onChange={handleChange("email")}
          aria-label="Email"
        />
      </div>
      <Textarea
        placeholder="How can I help you?"
        value={values.message}
        onChange={handleChange("message")}
        rows={4}
        aria-label="Message"
      />
      <Button
        type="submit"
        className="w-fit rounded-full bg-brand-purple px-8 text-white hover:bg-brand-purple-dark"
      >
        Submit
      </Button>
    </form>
  );
}
