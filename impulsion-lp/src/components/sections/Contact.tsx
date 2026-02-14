"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTrackEvent } from "@/hooks/useTrackEvent";
import { TRACKING_EVENTS } from "@/lib/tracking/events";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useUTM } from "@/hooks/useUTM";
import { motion } from "framer-motion";

const formSchema = z.object({
    name: z.string().min(2, "Nome é obrigatório"),
    phone: z.string().min(10, "Telefone inválido"),
    companyName: z.string().min(2, "Nome da empresa é obrigatório"),
    instagram: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
    const track = useTrackEvent();
    const { raw: utms } = useUTM(); // Hidden UTM fields

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormValues) => {
        // Here you would integrate with your backend or email service
        // For now, we simulate success and track

        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));

            track({
                event: TRACKING_EVENTS.FORM_SUBMIT,
                category: "contact",
                label: "lead_form",
                metadata: {
                    ...data,
                    ...utms, // Include UTMs in metadata
                },
            });

            alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");

        } catch (error) {
            console.error("Submission error:", error);
            track({
                event: TRACKING_EVENTS.FORM_ERROR,
                category: "contact",
                label: "lead_form_error",
            });
        }
    };

    return (
        <section className="py-24 bg-white border-t border-gray-100" id="contact">
            <div className="container px-4 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-stretch">

                    {/* Left Side: Copy & Social Proof (Content from Option 3, Style from Option 1) */}
                    <div className="flex flex-col justify-between h-full">
                        <div className="space-y-6">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="text-4xl md:text-5xl font-heading font-bold text-black leading-tight tracking-tight"
                            >
                                Pronto para <span className="text-primary">escalar</span> seus resultados?
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-lg text-gray-600 max-w-xl"
                            >
                                Solicite seu diagnóstico gratuito e descubra como colocar sua empresa no topo das buscas.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex gap-4 items-center pt-8 md:pt-0"
                        >
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs text-gray-500 font-bold shadow-sm">
                                        👤
                                    </div>
                                ))}
                            </div>
                            <p className="text-gray-600 text-sm font-medium">Junte-se a CENTENAS de empresas</p>
                        </motion.div>
                    </div>

                    {/* Right Side: Form (Style from Option 1 - Clean/White) */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-200 shadow-sm"
                    >
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="space-y-4">
                                <Input
                                    placeholder="Nome completo"
                                    {...register("name")}
                                    className="bg-white border-gray-200 text-black placeholder:text-gray-400 h-12 focus:ring-black focus:border-black"
                                    error={errors.name?.message}
                                    trackingLabel="name_field"
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        placeholder="Seu WhatsApp"
                                        type="tel"
                                        {...register("phone")}
                                        className="bg-white border-gray-200 text-black placeholder:text-gray-400 h-12 focus:ring-black focus:border-black"
                                        error={errors.phone?.message}
                                        trackingLabel="phone_field"
                                    />
                                    <Input
                                        placeholder="Nome da empresa"
                                        {...register("companyName")}
                                        className="bg-white border-gray-200 text-black placeholder:text-gray-400 h-12 focus:ring-black focus:border-black"
                                        error={errors.companyName?.message}
                                        trackingLabel="company_field"
                                    />
                                </div>

                                <Input
                                    placeholder="@seuinstagram (opcional)"
                                    {...register("instagram")}
                                    className="bg-white border-gray-200 text-black placeholder:text-gray-400 h-12 focus:ring-black focus:border-black"
                                    error={errors.instagram?.message}
                                    trackingLabel="instagram_field"
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-14 text-lg font-bold mt-4 bg-black text-white hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
                                disabled={isSubmitting}
                                trackingLabel="submit_form"
                            >
                                {isSubmitting ? "ENVIANDO..." : "QUERO MEU DIAGNÓSTICO GRATUITO"}
                            </Button>

                            <p className="text-xs text-gray-500 mt-4 text-center">
                                Seus dados estão 100% seguros. Resposta em até 24h.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

