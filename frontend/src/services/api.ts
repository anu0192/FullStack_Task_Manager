import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest, TasksPageResponse } from '../types/task';
import { LoginRequest, RegisterRequest, AuthResponse, RefreshTokenRequest } from '../types/auth';

export class ApiService {
    private axiosInstance: AxiosInstance;
    private baseURL: string;

    constructor() {
        this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

        this.axiosInstance = axios.create({
            baseURL: this.baseURL,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Request interceptor for adding auth token
        this.axiosInstance.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                const token = localStorage.getItem('accessToken');
                if (token && config.headers) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Response interceptor for handling token refresh
        this.axiosInstance.interceptors.response.use(
            (response: AxiosResponse) => response,
            async (error) => {
                const originalRequest = error.config;

                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;

                    try {
                        // Try to refresh token
                        const refreshToken = localStorage.getItem('refreshToken');
                        if (!refreshToken) {
                            throw new Error('No refresh token available');
                        }

                        const response = await axios.post<AuthResponse>(
                            `${this.baseURL}/auth/refresh`,
                            { refreshToken } as RefreshTokenRequest
                        );

                        const { accessToken, refreshToken: newRefreshToken } = response.data;

                        // Store new tokens
                        localStorage.setItem('accessToken', accessToken);
                        localStorage.setItem('refreshToken', newRefreshToken);

                        // Update authorization header
                        if (originalRequest.headers) {
                            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                        }

                        // Retry original request
                        return this.axiosInstance(originalRequest);
                    } catch (refreshError) {
                        // Refresh failed, logout user
                        localStorage.removeItem('accessToken');
                        localStorage.removeItem('refreshToken');
                        window.location.href = '/login';
                        return Promise.reject(refreshError);
                    }
                }

                return Promise.reject(error);
            }
        );
    }

    // Auth methods
    async login(email: string, password: string): Promise<AuthResponse> {
        const response = await this.axiosInstance.post<AuthResponse>('/auth/login', {
            email,
            password,
        } as LoginRequest);
        return response.data;
    }

    async register(email: string, password: string, name: string): Promise<AuthResponse> {
        const response = await this.axiosInstance.post<AuthResponse>('/auth/register', {
            email,
            password,
            name,
        } as RegisterRequest);
        return response.data;
    }

    async logout(): Promise<void> {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
            try {
                await this.axiosInstance.post('/auth/logout', { refreshToken } as RefreshTokenRequest);
            } catch (error) {
                // Continue with logout even if API call fails
                console.error('Logout API call failed:', error);
            }
        }
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
    }

    // Task methods
    async getTasks(params?: {
        status?: string;
        priority?: string;
        assigneeId?: number;
        page?: number;
        size?: number;
        sort?: string;
    }): Promise<TasksPageResponse> {
        const response = await this.axiosInstance.get<TasksPageResponse>('/tasks', { params });
        return response.data;
    }

    async getTask(id: number): Promise<Task> {
        const response = await this.axiosInstance.get<Task>(`/tasks/${id}`);
        return response.data;
    }

    async createTask(task: CreateTaskRequest): Promise<Task> {
        const response = await this.axiosInstance.post<Task>('/tasks', task);
        return response.data;
    }

    async updateTask(id: number, task: UpdateTaskRequest): Promise<Task> {
        const response = await this.axiosInstance.put<Task>(`/tasks/${id}`, task);
        return response.data;
    }

    async deleteTask(id: number): Promise<void> {
        await this.axiosInstance.delete(`/tasks/${id}`);
    }

    async updateTaskStatus(id: number, status: string): Promise<Task> {
        const response = await this.axiosInstance.put<Task>(`/tasks/${id}/status`, { status });
        return response.data;
    }
}

export const apiService = new ApiService();

