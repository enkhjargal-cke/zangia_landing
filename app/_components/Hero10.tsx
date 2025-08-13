"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/custom/FormInput";
import { useMutation } from "@tanstack/react-query";
import { request } from "@/lib/request";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(3, {
    message: "Username must be at least 3 characters.",
  }),
  email: z.string().email("Invalid email"),
});
type FormValues = z.infer<typeof formSchema>;
export default function Hero10() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: FormValues) =>
      request({
        url: "/posts",
        method: "POST",
        data,
      }),
    onSuccess: () => {
      toast.success("Таны мэдээллийг амжиллтай бүртгэж авлаа!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit form");
    },
  });

  function onSubmit(values: FormValues) {
    mutate(values);
  }

  return (
    <div className="bg-[url(/images/hero4.jpg)] flex flex-col gap-4 justify-center bg-blue-600 bg-blend-multiply py-24 bg-cover bg-center relative text-white">
      <h1 className="text-4xl font-bold text-center">
        Let`s About Business <br />
        Solutions With Us
      </h1>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto"
        >
          <FormInput<FormValues>
            control={form.control}
            name="name"
            placeholder="Your Name"
            className="max-w-full min-w-[250px] bg-transparent placeholder:text-white text-white"
          />

          <FormInput<FormValues>
            control={form.control}
            name="email"
            placeholder="Your Email"
            className="max-w-full min-w-[250px] bg-transparent placeholder:text-white text-white"
            type="email"
          />

          <Button
            type="submit"
            className="bg-white font-medium text-black hover:text-white flex gap-2"
          >
            {isPending && <Loader2 className="animate-spin size-4" />}
            SUBMIT NOW
          </Button>
        </form>
      </Form>
      <div className=""></div>
    </div>
  );
}
