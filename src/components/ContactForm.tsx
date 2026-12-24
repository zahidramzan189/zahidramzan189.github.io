"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { services } from "@/data/content";
import { emailLink, whatsappLink } from "@/lib/links";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Keep your name under 100 characters."),
  business: z.string().trim().max(150, "Keep this under 150 characters."),
  service: z.string(),
  task: z.string().trim().min(10, "Describe the task in at least 10 characters.").max(1500, "Keep this under 1,500 characters."),
});
type FormValues = z.infer<typeof schema>;

function toMessage(v: FormValues): string {
  return [`Hi Zahid, I'm ${v.name}${v.business ? ` from ${v.business}` : ""}.`, `I'm interested in: ${v.service}`, "", v.task].join("\n");
}

export function ContactForm() {
  const [opened, setOpened] = useState<"WhatsApp" | "email" | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", business: "", service: "Not sure yet", task: "" },
  });

  const openWith = (channel: "WhatsApp" | "email") =>
    handleSubmit((values) => {
      const message = toMessage(values);
      const link = document.createElement("a");
      link.href = channel === "WhatsApp" ? whatsappLink(message) : emailLink(`AI project enquiry from ${values.name}`, message);
      if (channel === "WhatsApp") {
        link.target = "_blank";
        link.rel = "noopener";
      }
      link.click();
      setOpened(channel);
    });

  return (
    <form noValidate onSubmit={openWith("WhatsApp")} className="space-y-5 rounded-3xl bg-panel p-6 text-ink sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">Your name</label>
          <input id="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-error" className="field mt-1.5" {...register("name")} />
          <p id="name-error" role="alert" className="error">{errors.name?.message}</p>
        </div>
        <div>
          <label htmlFor="business" className="font-medium">Business (optional)</label>
          <input id="business" autoComplete="organization" aria-describedby="business-error" className="field mt-1.5" {...register("business")} />
          <p id="business-error" role="alert" className="error">{errors.business?.message}</p>
        </div>
      </div>
      <div>
        <label htmlFor="service" className="font-medium">What do you need?</label>
        <select id="service" className="field mt-1.5" {...register("service")}>
          <option>Not sure yet</option>
          {services.map((s) => <option key={s.name}>{s.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="task" className="font-medium">Which task takes too long today?</label>
        <textarea id="task" rows={4} aria-invalid={!!errors.task} aria-describedby="task-error" className="field mt-1.5" {...register("task")} />
        <p id="task-error" role="alert" className="error">{errors.task?.message}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn bg-coral text-[#1c0d08]">Continue on WhatsApp</button>
        <button type="button" onClick={openWith("email")} className="btn border border-ink">Continue by email</button>
      </div>
      <p role="status" className="text-[15px] text-soft">
        {opened ? `Your message is ready in ${opened}. Press send there to reach me.` : "This opens your own app with the message typed. Nothing is stored on this site."}
      </p>
    </form>
  );
}
