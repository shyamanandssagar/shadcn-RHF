"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters."),
  bio: z.string().min(10, "Bio must be atleast 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

function onSubmit(data: FormValues) {
  console.log(data);
}

const Form1 = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", bio: "" },
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 space-y-12">
      <div className="w-full max-w-md border rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-center">
          FieldSet outside FieldGroup
        </h2>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <fieldset>
            <FieldLegend>Profile Information</FieldLegend>
            <FieldDescription>
              This information will appear on your public profile
            </FieldDescription>
            <FieldGroup>
              {/* --- Full Name --- */}
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="name">Full name</FieldLabel>
                    <Input
                      {...field}
                      id="name"
                      placeholder="Evil Rabbit"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="bio"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="bio">Bio</FieldLabel>
                    <Textarea
                      {...field}
                      id="bio"
                      placeholder="Tell us a little about yourself..."
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </fieldset>
          <Field orientation="horizontal" className="mt-4">
            <Button type="button" variant="outline" onClick={()=>form.reset()}>
              Reset
            </Button>
            <Button type="submit">Save</Button>
          </Field>
        </form>
      </div>
    </main>
  );
};

export default Form1;
