"use client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { Copy, Loader2Icon, AlertCircle } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Image from "next/image";

export default function PaymentModal({ 
    isOpen, 
    onClose, 
    plan, 
    onVerifyPayment,
    paymentRequestId 
}) {
    const [transactionId, setTransactionId] = useState("");
    const [senderUpiId, setSenderUpiId] = useState("");
    const [paymentTimestamp, setPaymentTimestamp] = useState("");
    const [verifying, setVerifying] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const UPI_ID = "milan212134@oksbi";
    const expectedAmount = plan?.cost ? plan.cost * 80 : 0;

    // Get payment request status if we have a paymentRequestId
    const paymentStatus = useQuery(
        api.users.getPaymentRequestStatus,
        paymentRequestId ? { paymentRequestId } : "skip"
    );

    const handleCopyUPI = async () => {
        try {
            await navigator.clipboard.writeText(UPI_ID);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy UPI ID:", err);
        }
    };

    const handleVerify = async () => {
        if (!transactionId || !senderUpiId || !paymentTimestamp) {
            setError("Please fill in all payment details");
            return;
        }
        
        setVerifying(true);
        setError("");
        
        try {
            await onVerifyPayment({
                paymentRequestId,
                transactionId,
                upiId: senderUpiId,
                paymentAmount: expectedAmount,
                paymentTimestamp: new Date(paymentTimestamp).toISOString()
            });
        } catch (err) {
            setError(err.message || "Failed to verify payment");
        } finally {
            setVerifying(false);
        }
    };

    // Reset form when modal closes
    useEffect(() => {
        if (!isOpen) {
            setTransactionId("");
            setSenderUpiId("");
            setPaymentTimestamp("");
            setError("");
        }
    }, [isOpen]);
    
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-[#00203F] border border-[#03e37e]/20 text-white max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">
                        Complete Your Purchase
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Pay ₹{expectedAmount} to get {plan?.credits} credits
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Payment status message */}
                    {paymentStatus?.data?.status === "verified" && (
                        <div className="bg-green-500/20 text-green-400 p-3 rounded-lg">
                            Payment verified! Your credits have been added.
                        </div>
                    )}
                    {paymentStatus?.data?.status === "rejected" && (
                        <div className="bg-red-500/20 text-red-400 p-3 rounded-lg">
                            Payment rejected: {paymentStatus.data.rejectionReason}
                        </div>
                    )}

                    {/* QR Code Section */}
                    <div className="flex justify-center">
                        <div className="w-64 h-64 bg-white p-3 rounded-lg flex items-center justify-center">
                            <div className="relative w-full h-full">
                                <Image
                                    src="/upi-qr.png"
                                    alt="UPI Payment QR Code"
                                    fill
                                    style={{ objectFit: "contain" }}
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* UPI ID Section */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Send payment to:</label>
                        <div className="flex items-center gap-2">
                            <Input
                                value={UPI_ID}
                                readOnly
                                className="bg-[#011b36] border-[#03e37e]/20 text-white"
                            />
                            <Button
                                onClick={handleCopyUPI}
                                className="shrink-0 bg-[#03e37e] text-[#00203F] hover:bg-[#03e37e]/80"
                            >
                                {copied ? "Copied!" : "Copy"}
                            </Button>
                        </div>
                    </div>

                    {/* Payment Details Form */}
                    <div className="space-y-3">
                        <div>
                            <label className="text-sm font-medium text-gray-300">Your UPI ID</label>
                            <Input
                                placeholder="Enter your UPI ID"
                                value={senderUpiId}
                                onChange={(e) => setSenderUpiId(e.target.value)}
                                className="bg-[#011b36] border-[#03e37e]/20 text-white"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-300">Transaction ID</label>
                            <Input
                                placeholder="Enter UPI transaction ID"
                                value={transactionId}
                                onChange={(e) => setTransactionId(e.target.value)}
                                className="bg-[#011b36] border-[#03e37e]/20 text-white"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-300">Payment Time</label>
                            <Input
                                type="datetime-local"
                                value={paymentTimestamp}
                                onChange={(e) => setPaymentTimestamp(e.target.value)}
                                className="bg-[#011b36] border-[#03e37e]/20 text-white"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-500/20 text-red-400 p-3 rounded-lg flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" />
                            {error}
                        </div>
                    )}

                    <Button
                        onClick={handleVerify}
                        disabled={verifying || !transactionId || !senderUpiId || !paymentTimestamp}
                        className="w-full bg-gradient-to-r from-[#03e37e] to-[#1d8bf9] text-[#00203F] hover:from-[#89ff8f] hover:to-[#1d8bf9] disabled:opacity-50"
                    >
                        {verifying ? (
                            <>
                                <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />
                                Verifying...
                            </>
                        ) : (
                            "Verify Payment"
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}