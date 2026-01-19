import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateOrderRequest } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useCreateOrder() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateOrderRequest) => {
      const validated = api.orders.create.input.parse(data);
      const res = await fetch(api.orders.create.path, {
        method: api.orders.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.orders.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create order");
      }
      return api.orders.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "تم استلام طلبك بنجاح! 🍵",
        description: "سنقوم بتجهيز الماتشا الخاصة بك وإرسالها قريباً.",
      });
    },
    onError: (error) => {
      toast({
        title: "حدث خطأ أثناء الطلب",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
