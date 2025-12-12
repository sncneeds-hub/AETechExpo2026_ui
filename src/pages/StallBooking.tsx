import { useState, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'react-hot-toast';
import { CheckCircle2, Loader2, Store, Upload, User, Mail, Phone, Building2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';
import { analyticsService } from '@/services/analytics';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Valid phone number required'),
  organization: z.string().min(2, 'Organization name is required'),
  stallType: z.string().min(1, 'Select a stall type'),
  stallSize: z.string().min(1, 'Select a stall size'),
  requestedLocation: z.string().optional(),
  specialRequirements: z.string().optional(),
  paymentAmount: z.number().min(1, 'Payment amount is required'),
  paymentTransactionId: z.string().optional(),
  paymentReceiptUrl: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

// Define stall types and sizes outside component to prevent recreation on every render
const stallTypes = [
  { value: 'title-partner', label: 'Title Partner - Center Stall (Premium)' },
  { value: 'co-partner', label: 'Co-Partner - 20x20 meters' },
  { value: 'associate-partner', label: 'Associate Partner - 10x30 or 20x20 meters' },
  { value: 'diamond-sponsor', label: 'Diamond Sponsor - ₹5 Lakh' },
  { value: 'platinum-sponsor', label: 'Platinum Sponsor - ₹3 Lakh' },
  { value: 'gold-sponsor', label: 'Gold Sponsor - ₹2 Lakh' },
  { value: 'silver-sponsor', label: 'Silver Sponsor - ₹1 Lakh' },
  { value: 'exhibitor', label: 'Exhibitor - ₹80,000' },
  { value: 'edu-tech', label: 'Education Technology' },
  { value: 'school-furniture', label: 'School Furniture & Equipment' },
  { value: 'digital-learning', label: 'Digital Learning Solutions' },
  { value: 'books-stationery', label: 'Books & Stationery' },
  { value: 'sports-equipment', label: 'Sports Equipment' },
  { value: 'uniforms-accessories', label: 'Uniforms & Accessories' },
  { value: 'other', label: 'Other' }
];

const stallSizes = [
  // Premium Locality Stalls
  { value: 'center-stall', label: 'Center Stall (Premium)', price: 0, category: 'title-partner' },
  { value: '20x20', label: '20x20 meters', price: 0, category: 'co-partner' },
  { value: '10x30-20x20', label: '10x30 or 20x20 meters', price: 0, category: 'associate-partner' },
  { value: '10x20-diamond', label: '10x20 meters (Diamond)', price: 500000, category: 'diamond-sponsor' },
  { value: '10x20-platinum', label: '10x20 meters (Platinum)', price: 300000, category: 'platinum-sponsor' },
  { value: '10x20-gold', label: '10x20 meters (Gold)', price: 200000, category: 'gold-sponsor' },
  { value: '10x10-silver', label: '10x10 meters (Silver)', price: 100000, category: 'silver-sponsor' },
  { value: '10x10-exhibitor', label: '10x10 meters (Exhibitor)', price: 80000, category: 'exhibitor' },
  // Standard Stalls (for other categories)
  { value: '3x3', label: '3x3 meters (Standard)', price: 15000, category: 'standard' },
  { value: '3x6', label: '3x6 meters (Large)', price: 25000, category: 'standard' },
  { value: '6x6', label: '6x6 meters (Premium)', price: 45000, category: 'standard' }
];

export default function StallBooking() {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    control
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  // Watch stallSize field and update paymentAmount accordingly
  const selectedStallSize = useWatch({
    control,
    name: 'stallSize'
  });

  const selectedStallType = useWatch({
    control,
    name: 'stallType'
  });

  // Filter stall sizes based on selected type
  const availableStallSizes = stallSizes.filter(size => {
    if (!selectedStallType) return true;
    if (size.category === 'standard') return !selectedStallType.includes('partner') && !selectedStallType.includes('sponsor') && selectedStallType !== 'exhibitor';
    return size.category === selectedStallType;
  });

  useEffect(() => {
    if (selectedStallSize) {
      const selected = stallSizes.find(s => s.value === selectedStallSize);
      if (selected) {
        setValue('paymentAmount', selected.price);
      }
    }
  }, [selectedStallSize, setValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('File size must be less than 5MB');
        analyticsService.trackError('File size exceeds limit', `File: ${file.name}, Size: ${file.size}`);
        return;
      }
      setReceiptFile(file);
      analyticsService.trackFileUpload(file.name, file.size, file.type);
    }
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    analyticsService.trackBookingStart();

    try {
      let receiptUrl = '';
      
      // Upload payment receipt if provided
      if (receiptFile) {
        try {
          const formData = new FormData();
          formData.append('file', receiptFile);

          const uploadResponse = await fetch(
            `${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/upload/payment-receipt`,
            {
              method: 'POST',
              body: formData
            }
          );

          if (!uploadResponse.ok) {
            throw new Error('File upload failed');
          }

          const uploadResult = await uploadResponse.json();
          receiptUrl = uploadResult.data?.url || '';
          toast.success('✓ Receipt uploaded successfully');
        } catch (uploadError) {
          console.error('File upload error:', uploadError);
          analyticsService.trackBookingError('File upload failed', { error: String(uploadError) });
          toast.warning('Receipt upload failed, but booking will continue without it');
        }
      }

      // Submit to MongoDB via Express API
      await apiService.submitStallBooking({
        userId: user?.id || 'guest',
        name: data.name,
        email: data.email,
        phone: data.phone,
        organization: data.organization,
        stallType: data.stallType,
        stallSize: data.stallSize,
        requestedLocation: data.requestedLocation || '',
        specialRequirements: data.specialRequirements || '',
        paymentStatus: receiptUrl ? 'completed' : 'pending',
        paymentAmount: data.paymentAmount,
        paymentReceiptUrl: receiptUrl,
        paymentTransactionId: data.paymentTransactionId || ''
      });

      analyticsService.trackBookingComplete({
        organization: data.organization,
        stallType: data.stallType,
        stallSize: data.stallSize,
        amount: data.paymentAmount
      });

      setIsSuccess(true);
      toast.success('🎉 Stall booking submitted successfully!');
      reset();
      setReceiptFile(null);

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Booking error:', error);
      analyticsService.trackBookingError('Booking submission failed', { error: String(error) });
      toast.error('Failed to submit booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4 mt-20">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Booking Submitted!</CardTitle>
            <CardDescription className="text-base">
              Your stall booking has been submitted successfully.
              Our sales team will review your payment and contact you within 24 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setIsSuccess(false)} className="w-full">
              Submit Another Booking
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 mt-20 py-8 sm:py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="space-y-3 pb-8">
            <div className="flex items-center justify-center">
              <Store className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl sm:text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Book Your Stall
            </CardTitle>
            <CardDescription className="text-center text-sm sm:text-base">
              📅 January 9-11, 2026 | 📍 Maharaja Ground, Mysore
            </CardDescription>
            <p className="text-center text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
              Showcase your products and services to thousands of educators and decision-makers
            </p>
          </CardHeader>
          <CardContent className="pt-8 pb-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Exhibitor Information */}
              <div className="space-y-5">
                <h3 className="text-lg font-semibold text-foreground border-b pb-2">
                  Exhibitor Information
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    Contact Person Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter contact person name"
                    {...register('name')}
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization" className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    Organization/Company Name *
                  </Label>
                  <Input
                    id="organization"
                    placeholder="Enter your organization name"
                    {...register('organization')}
                    className={errors.organization ? 'border-red-500' : ''}
                  />
                  {errors.organization && (
                    <p className="text-sm text-red-500">{errors.organization.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      {...register('email')}
                      className={errors.email ? 'border-red-500' : ''}
                    />
                    {errors.email && (
                      <p className="text-sm text-red-500">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      {...register('phone')}
                      className={errors.phone ? 'border-red-500' : ''}
                    />
                    {errors.phone && (
                      <p className="text-sm text-red-500">{errors.phone.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Stall Details */}
              <div className="space-y-5">
                <h3 className="text-lg font-semibold text-foreground border-b pb-2">
                  Stall Details
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="stallType">Stall Type *</Label>
                  <select
                    id="stallType"
                    {...register('stallType')}
                    className={`w-full rounded-md border ${errors.stallType ? 'border-red-500' : 'border-input'} bg-background px-3 py-2`}
                  >
                    <option value="">Select stall type</option>
                    {stallTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {errors.stallType && (
                    <p className="text-sm text-red-500">{errors.stallType.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stallSize">Stall Size *</Label>
                  <select
                    id="stallSize"
                    {...register('stallSize')}
                    className={`w-full rounded-md border ${errors.stallSize ? 'border-red-500' : 'border-input'} bg-background px-3 py-2`}
                  >
                    <option value="">Select stall size</option>
                    {availableStallSizes.map((size) => (
                      <option key={size.value} value={size.value}>
                        {size.label} {size.price > 0 ? `- ₹${size.price.toLocaleString()}` : '(To be confirmed)'}
                      </option>
                    ))}
                  </select>
                  {errors.stallSize && (
                    <p className="text-sm text-red-500">{errors.stallSize.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requestedLocation">Preferred Location (Optional)</Label>
                  <Input
                    id="requestedLocation"
                    placeholder="e.g., Near entrance, Corner stall"
                    {...register('requestedLocation')}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialRequirements">Special Requirements (Optional)</Label>
                  <Textarea
                    id="specialRequirements"
                    placeholder="Power requirements, extra furniture, special setup needs..."
                    {...register('specialRequirements')}
                    rows={3}
                  />
                </div>
              </div>

              {/* Payment Information */}
              <div className="space-y-5">
                <h3 className="text-lg font-semibold text-foreground border-b pb-2">
                  Payment Information
                </h3>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-yellow-800 mb-2">⚠️ Payment Methods Accepted</p>
                  <p className="text-sm text-yellow-700">
                    We accept payments only via <strong>Bank Transfer</strong> or <strong>UPI</strong>. Please complete the payment before submitting your booking.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Bank Transfer Details */}
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      Bank Transfer Details
                    </h4>
                    <div className="text-sm space-y-2 bg-background rounded p-3">
                      <p><strong>Account Name:</strong> AE Tech Expo 2026</p>
                      <p><strong>Account Number:</strong> 1234567890</p>
                      <p><strong>IFSC Code:</strong> ABCD0123456</p>
                      <p><strong>Bank:</strong> Example Bank, Mysore</p>
                      <p><strong>Branch:</strong> Mysore Main</p>
                    </div>
                  </div>

                  {/* UPI Payment Details */}
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Phone className="h-5 w-5 text-primary" />
                      UPI Payment
                    </h4>
                    <div className="text-sm space-y-3 bg-background rounded p-3">
                      <div>
                        <p className="font-semibold mb-1">UPI ID:</p>
                        <p className="font-mono text-lg">aetechexpo@upi</p>
                      </div>
                      <div className="border-t pt-3">
                        <p className="text-xs text-muted-foreground mb-2">Scan QR Code to Pay:</p>
                        <div className="w-32 h-32 bg-white border-2 border-gray-200 rounded flex items-center justify-center">
                          <p className="text-xs text-center text-gray-400">UPI QR Code<br />Placeholder</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paymentAmount">Payment Amount *</Label>
                  <Input
                    id="paymentAmount"
                    type="number"
                    placeholder="Enter amount paid"
                    {...register('paymentAmount', { valueAsNumber: true })}
                    className={errors.paymentAmount ? 'border-red-500' : ''}
                  />
                  {errors.paymentAmount && (
                    <p className="text-sm text-red-500">{errors.paymentAmount.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paymentTransactionId">Transaction ID (Optional)</Label>
                  <Input
                    id="paymentTransactionId"
                    placeholder="Enter transaction/reference ID"
                    {...register('paymentTransactionId')}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paymentReceipt" className="flex items-center gap-2">
                    <Upload className="h-4 w-4 text-muted-foreground" />
                    Upload Payment Receipt (Optional)
                  </Label>
                  <Input
                    id="paymentReceipt"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                  />
                  {receiptFile && (
                    <p className="text-sm text-green-600">✓ File selected: {receiptFile.name}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Accepted formats: JPG, PNG, PDF (Max 5MB)
                  </p>
                </div>
              </div>

              <div className="pt-8 space-y-4">
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Submitting Booking...
                    </>
                  ) : (
                    'Submit Stall Booking'
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center leading-relaxed">
                  Your booking will be reviewed by our team. You'll receive a confirmation email within 24 hours.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 sm:mt-10 text-center space-y-3">
          <p className="text-sm text-muted-foreground font-medium">
            Need assistance with booking?
          </p>
          <p className="text-sm space-x-2">
            <span>📧</span>
            <a href="mailto:sales@aetechexpo.com" className="text-primary hover:underline font-medium">
              sales@aetechexpo.com
            </a>
            <span>|</span>
            <span>📞</span>
            <a href="tel:+919876543210" className="text-primary hover:underline font-medium">
              +91 98765 43210
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
