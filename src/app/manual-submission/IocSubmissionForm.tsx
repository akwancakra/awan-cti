import { useFormik } from "formik";
import { useIocStore } from "@/stores";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import {
  iocFormSchema,
  iocTypeOptions,
  tlpOptions,
  sourceOptions,
  type IocFormValues,
} from "./IocFormSchema";
import { AlertCircle, Loader2 } from "lucide-react";

export function IocSubmissionForm() {
  const { addIoc } = useIocStore();

  const formik = useFormik<IocFormValues>({
    initialValues: {
      type: "ip",
      value: "",
      confidence: 70,
      tags: "",
      tlp: "GREEN",
      source: "Manual",
      notes: "",
    },
    validationSchema: iocFormSchema,
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newIoc = {
        id: crypto.randomUUID(),
        type: values.type as
          | "ip"
          | "domain"
          | "url"
          | "md5"
          | "sha1"
          | "sha256"
          | "email"
          | "asn",
        value: values.value || "",
        compositeScore: 0,
        confidence: values.confidence ?? 70,
        status: "active" as const,
        tlp: values.tlp as "WHITE" | "GREEN" | "AMBER" | "RED",
        tags: values.tags
          ? values.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : [],
        sources: [values.source],
        sourceCount: 1,
        firstSeen: new Date().toISOString(),
        lastSeen: new Date().toISOString(),
      };

      addIoc(newIoc);
      setSubmitting(false);
      resetForm();
    },
  });

  const getFieldError = (field: keyof IocFormValues) => {
    const error = formik.errors[field];
    const touched = formik.touched[field];
    if (error && touched) return error as string;
    return undefined;
  };

  const hasErrors =
    Object.keys(formik.errors).length > 0 &&
    Object.keys(formik.touched).length > 0;

  return (
    <div className="max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Submit New IoC</CardTitle>
          <CardDescription>
            Manually submit an Indicator of Compromise for enrichment and tracking.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                  IoC Type
                </label>
                <Select
                  value={formik.values.type}
                  onValueChange={(value) => {
                    formik.setFieldValue("type", value);
                    formik.setFieldError("value", undefined);
                  }}
                >
                  <SelectTrigger className={getFieldError("type") ? "border-critical" : ""}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {iocTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                  Confidence Score
                </label>
                <div className="flex items-center gap-3">
                  <Input
                    type="range"
                    min="1"
                    max="100"
                    value={formik.values.confidence}
                    onChange={(e) => formik.setFieldValue("confidence", parseInt(e.target.value))}
                    className="h-2 flex-1 cursor-pointer appearance-none rounded-full bg-raised accent-token"
                  />
                  <span className="w-10 text-right font-mono text-base font-semibold text-token">
                    {formik.values.confidence}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                IoC Value
              </label>
              <Input
                name="value"
                placeholder={
                  formik.values.type === "ip" ? "185.220.101.47"
                    : formik.values.type === "domain" ? "malicious-domain.com"
                    : formik.values.type === "url" ? "https://evil.com/payload.exe"
                    : formik.values.type === "md5" ? "d41d8cd98f00b204e9800998ecf8427e"
                    : formik.values.type === "sha1" ? "da39a3ee5e6b4b0d3255bfef95601890afd80709"
                    : formik.values.type === "sha256" ? "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
                    : formik.values.type === "email" ? "attacker@evil.com"
                    : formik.values.type === "asn" ? "AS15169" : ""
                }
                value={formik.values.value}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={getFieldError("value") ? "border-critical" : ""}
              />
              {getFieldError("value") && (
                <p className="mt-1 text-sm text-critical font-mono">{getFieldError("value")}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                  TLP Level
                </label>
                <Select value={formik.values.tlp} onValueChange={(value) => formik.setFieldValue("tlp", value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {tlpOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                  Source
                </label>
                <Select value={formik.values.source} onValueChange={(value) => formik.setFieldValue("source", value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {sourceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                Tags (comma-separated)
              </label>
              <Input
                name="tags"
                placeholder="ransomware, apt, c2, phishing"
                value={formik.values.tags}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            <div>
              <label className="mb-2 block font-mono text-sm uppercase tracking-wider text-ink-muted">
                Analyst Notes
              </label>
              <Textarea
                name="notes"
                placeholder="Additional context about this IoC..."
                value={formik.values.notes}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                rows={4}
                className={getFieldError("notes") ? "border-critical" : ""}
              />
            </div>

            {hasErrors && (
              <div className="flex items-start gap-2 rounded-lg border border-critical/25 bg-critical-dim p-3">
                <AlertCircle className="w-4 h-4 text-critical flex-shrink-0 mt-0.5" />
                <div className="text-sm text-critical">Please fix the errors above before submitting.</div>
              </div>
            )}

            <CardFooter className="px-0 border-t-0">
              <Button type="submit" variant="default" disabled={formik.isSubmitting}>
                {formik.isSubmitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin" />Submitting...</>
                ) : "Submit IoC"}
              </Button>
              <Button type="button" variant="ghost" onClick={() => formik.resetForm()} disabled={formik.isSubmitting}>
                Reset
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
