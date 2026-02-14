// API Client para conectar con el backend Spring Boot
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface RequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: unknown;
    headers?: Record<string, string>;
}

export class ApiClient {
    private baseUrl: string;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
    }

    private getAuthHeader(): Record<string, string> {
        if (typeof window === 'undefined') return {};
        const token = localStorage.getItem('token');
        return token ? { Authorization: `Bearer ${token}` } : {};
    }

    private getToken(): string | null {
        if (typeof window === 'undefined') return null;
        return localStorage.getItem('token');
    }

    async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
        const { method = 'GET', body, headers = {} } = options;

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...this.getAuthHeader(),
                ...headers,
            },
            body: body ? JSON.stringify(body) : undefined,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ message: 'Error de conexión' }));
            throw new Error(error.message || 'Error en la solicitud');
        }

        return response.json();
    }

    // ============ AUTH ============
    async login(email: string, password: string) {
        const data = await this.request<{ accessToken: string; refreshToken: string; expiresIn: number }>('/api/auth/login', {
            method: 'POST',
            body: { email, password },
        });
        if (typeof window !== 'undefined') {
            localStorage.setItem('token', data.accessToken);  // Backend devuelve 'accessToken', no 'token'
        }
        return data;
    }

    async register(email: string, password: string, fullName: string) {
        return this.request('/api/auth/register', {
            method: 'POST',
            body: { email, password, fullName },
        });
    }

    logout() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('token');
        }
    }

    // ============ SERVICES (PÚBLICO) ============
    async getServices() {
        return this.request<Service[]>('/api/services');
    }

    async getService(id: number) {
        return this.request<Service>(`/api/services/${id}`);
    }

    // ============ ORDERS/APPOINTMENTS ============
    async createOrder(data: CreateOrderData) {
        return this.request<Order>('/api/appointments/create', {
            method: 'POST',
            body: data,
        });
    }

    // ============ TESTIMONIALS ============
    async getActiveTestimonials() {
        return this.request<Testimonial[]>('/api/testimonials/active');
    }

    async submitTestimonial(data: SubmitTestimonialData) {
        return this.request<Testimonial>('/api/testimonials', {
            method: 'POST',
            body: data,
        });
    }

    // ============ CONTACT ============
    async submitContact(data: ContactFormData) {
        return this.request<string>('/api/contact', {
            method: 'POST',
            body: data,
        });
    }

    // ============ LEAD MAGNET ============
    async submitLeadMagnet(email: string) {
        return this.request<string>('/api/marketing/lead-magnet', {
            method: 'POST',
            body: null,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });
    }

    // ============ USER RESOURCES (PRIVADO) ============
    async getMyResources(userId: number) {
        return this.request<Resource[]>(`/api/my-area/resources/${userId}`);
    }

    // ============ AVAILABILITY (PÚBLICO) ============
    async getAvailabilityForDate(date: string) {
        return this.request<AvailabilityResponse>(`/api/availability/date?date=${date}`);
    }

    async getAvailabilityForMonth(year: number, month: number) {
        return this.request<AvailabilityResponse[]>(`/api/availability/month?year=${year}&month=${month}`);
    }

    async checkDateAvailability(date: string) {
        return this.request<{ date: string; hasAvailability: boolean }>(`/api/availability/check?date=${date}`);
    }

    // ============ ADMIN - SERVICES ============
    async adminGetAllServices() {
        return this.request<Service[]>('/api/admin/services');
    }

    async adminCreateService(service: Omit<Service, 'id'>) {
        return this.request<Service>('/api/admin/services', {
            method: 'POST',
            body: service,
        });
    }

    async adminUpdateService(id: number, service: Partial<Service>) {
        return this.request<Service>(`/api/admin/services/${id}`, {
            method: 'PUT',
            body: service,
        });
    }

    async adminDeleteService(id: number) {
        return this.request<void>(`/api/admin/services/${id}`, {
            method: 'DELETE',
        });
    }

    // ============ ADMIN - TESTIMONIALS ============
    async adminApproveTestimonial(id: number) {
        return this.request<void>(`/api/testimonials/${id}/approve`, {
            method: 'PUT',
        });
    }

    async adminDeleteTestimonial(id: number) {
        return this.request<void>(`/api/testimonials/${id}`, {
            method: 'DELETE',
        });
    }

    // ============ ADMIN - DASHBOARD ============
    async adminGetDashboardStats() {
        return this.request<DashboardStats>('/api/admin/dashboard/stats');
    }

    // ============ ADMIN - COUPONS ============
    async adminGetAllCoupons() {
        return this.request<Coupon[]>('/api/admin/coupons');
    }

    async adminCreateCoupon(coupon: CreateCouponData) {
        return this.request<Coupon>('/api/admin/coupons/create', {
            method: 'POST',
            body: coupon,
        });
    }

    // ============ ADMIN - RESOURCES ============
    async adminUploadResource(formData: FormData) {
        const token = this.getToken();
        const response = await fetch(`${this.baseUrl}/api/admin/resources/upload`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
            body: formData, // No set Content-Type, let browser set it for multipart
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response.json();
    }

    async adminAssignResource(resource: CreateResourceData) {
        return this.request<Resource>('/api/admin/resources/assign', {
            method: 'POST',
            body: resource,
        });
    }

    // ============ ADMIN - TESTIMONIALS (All including pending) ============
    async adminGetAllTestimonials() {
        return this.request<Testimonial[]>('/api/testimonials/admin/all');
    }
}


// Types
export interface Service {
    id: number;
    internalName?: string;
    commercialName: string;
    description?: string;
    price: number;
    currency?: string;
}


export interface Testimonial {
    id: number;
    clientName: string;
    content: string;
    rating: number;
    approved: boolean;
}

export interface Resource {
    id: number;
    title: string;
    fileUrl: string;
    type: 'PDF' | 'VIDEO' | 'AUDIO' | 'GUIDE_PDF' | 'RECORDING_MP4';
    uploadDate?: string;
}

export interface CreateOrderData {
    serviceId: number;
    appointmentDate: string;
    includeRecording: boolean;
    clientEmail: string;
    clientName: string;
}

export interface Order {
    id: number;
    service: Service;
    clientEmail: string;
    createdAt: string;
    status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
    paymentGatewayId?: string;
    sessionRecorded: boolean;
    discountAmount?: number;
    appliedCouponCode?: string;
    finalPrice?: number;
}

export interface SubmitTestimonialData {
    clientName: string;
    content: string;
    rating: number;
}

export interface ContactFormData {
    name: string;
    email: string;
    phone?: string;
    message: string;
}

export interface TimeSlot {
    time: string;
    available: boolean;
    remainingSpots: number;
}

export interface AvailabilityResponse {
    date: string;
    slots: TimeSlot[];
}

// Admin Types
export interface DashboardStats {
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
    pendingTestimonials: number;
}

export interface Coupon {
    id: number;
    code: string;
    discountPercentage: number;
    expiryDate: string;
    active: boolean;
}

export interface CreateCouponData {
    code: string;
    discountPercentage: number;
    expiryDate: string;
}

export interface CreateResourceData {
    title: string;
    fileUrl: string;
    type: ResourceType;
    userId?: number;
}

export enum ResourceType {
    AUDIO_RECORDING = 'AUDIO_RECORDING',
    PDF_GUIDE = 'PDF_GUIDE',
    VIDEO = 'VIDEO',
}

export const api = new ApiClient(API_URL);



