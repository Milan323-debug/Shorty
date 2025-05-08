"use client"
import { useAuthContext } from "@/app/provider";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CreditCard, Gem } from "lucide-react";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import React, { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import PaymentModal from "./_components/PaymentModal";
import { Scrollbar } from "@radix-ui/react-scroll-area";

export const creditsPlans = [
    {
        credits: 10,
        cost: 1,
        description: "Perfect for quick edits and small projects.",
    },
    {
        credits: 100,
        cost: 5,
        description: "For small to medium projects.",
    },
    {
        credits: 1000,
        cost: 10,
        description: "For medium to large projects.",
    }
]

function Billing(){
    const { user } = useAuthContext();
    const router = useRouter();
    const createPaymentRequest = useMutation(api.users.createPaymentRequest);
    const verifyPayment = useMutation(api.users.verifyPayment);
    const pendingRequest = useQuery(api.users.getPendingPaymentRequest, 
        user?.convexId ? { userId: user.convexId } : "skip"
    );

    const [selectedPlan, setSelectedPlan] = useState(null);
    const [paymentRequestId, setPaymentRequestId] = useState(null);
    const [error, setError] = useState(null);

    const handlePurchase = async (plan) => {
        try {
            setError(null);
            
            if (!user?.convexId) {
                setError("Please sign in to purchase credits");
                return;
            }

            // Check for pending requests
            if (pendingRequest) {
                setSelectedPlan(plan);
                setPaymentRequestId(pendingRequest._id);
                return;
            }

            // Create new payment request with initial details
            const request = await createPaymentRequest({
                userId: user.convexId,
                credits: plan.credits,
                cost: plan.cost,
                status: "pending",
                paymentAmount: plan.cost * 80,  // Convert to INR
                createdAt: Date.now()
            });

            setSelectedPlan(plan);
            setPaymentRequestId(request);
        } catch (err) {
            console.error('Failed to create payment request:', err);
            setError('Failed to start payment process. Please try again.');
        }
    };

    const handleVerifyPayment = async ({ paymentRequestId, transactionId, upiId, paymentAmount, paymentTimestamp }) => {
        try {
            await verifyPayment({
                paymentRequestId,
                transactionId,
                upiId,
                paymentAmount,
                paymentTimestamp
            });
        } catch (err) {
            throw err;
        }
    };

    const closePaymentModal = () => {
        setSelectedPlan(null);
        setPaymentRequestId(null);
    };
    
    return (
        <div className="h-screen w-full overflow-y-auto bg-gradient-to-b from-[#00203F] to-[#012a52] text-white">
            <div className="flex flex-col min-h-full">
                <div className="sticky top-0 z-10 bg-[#00203F] p-5">
                    <Button 
                        variant="outline" 
                        onClick={() => router.back()}
                        className="bg-transparent border border-[#03e37e]/20 hover:bg-[#03e37e]/10 hover:border-[#03e37e]/40 transition-all duration-300"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4 text-[#03e37e]" /> Back
                    </Button>
                </div>

                <div className="flex-1 w-full px-4 pb-8">
                    <div className="max-w-7xl mx-auto space-y-8">
                        <div className="text-center space-y-4">
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">
                                Choose Your Plan
                            </h1>
                            <p className="text-gray-400 max-w-2xl mx-auto">
                                Select the perfect credit package for your video creation needs. The more credits you buy, the more videos you can create!
                            </p>
                            {error && (
                                <p className="text-red-500 text-sm">{error}</p>
                            )}
                            <div className="inline-flex items-center gap-2 bg-[#03e37e]/10 px-4 py-2 rounded-full">
                                <Gem className="w-4 h-4 text-[#03e37e]" />
                                <span className="text-[#03e37e]">Current Balance: {user?.credits || 0} credits</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                            {creditsPlans.map((plan, index) => (
                                <div 
                                    key={index} 
                                    className="relative group p-6 rounded-xl bg-gradient-to-br from-[#011b36] to-[#012a52] border border-[#03e37e]/20 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-[#03e37e]/10"
                                >
                                    <div className="absolute inset-0.5 rounded-xl bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] opacity-0 group-hover:opacity-5 transition duration-300"></div>
                                    <div className="relative space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Gem className="w-5 h-5 text-[#03e37e]" />
                                                <h3 className="text-xl font-semibold">{plan.credits} Credits</h3>
                                            </div>
                                            <span className="text-2xl font-bold bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] bg-clip-text text-transparent">
                                                ₹{plan.cost * 80}
                                            </span>
                                        </div>
                                        <p className="text-gray-400 text-sm">{plan.description}</p>
                                        <Button 
                                            className="w-full bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-[#00203F] hover:from-[#89ff8f] hover:to-[#1d8bf9] font-semibold py-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 group"
                                            onClick={() => handlePurchase(plan)}
                                        >
                                            <span className="relative inline-flex items-center gap-2">
                                                <span className="absolute inset-0 bg-white rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                                                <CreditCard className="w-4 h-4" />
                                                Pay with UPI
                                            </span>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <PaymentModal
                    isOpen={!!selectedPlan}
                    onClose={closePaymentModal}
                    plan={selectedPlan}
                    onVerifyPayment={handleVerifyPayment}
                    paymentRequestId={paymentRequestId}
                />
            </div>
        </div>
    );
}

export default Billing;