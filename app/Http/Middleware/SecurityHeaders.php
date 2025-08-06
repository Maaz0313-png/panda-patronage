<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Set security headers
        $response->headers->set('X-Frame-Options', 'DENY');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('X-XSS-Protection', '1; mode=block');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        // Content Security Policy (disable in development, strict in production)
        if (app()->environment('local')) {
            // Very permissive CSP for development to avoid Vite issues
            $csp = "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob: *; " .
                "script-src 'self' 'unsafe-inline' 'unsafe-eval' *; " .
                "style-src 'self' 'unsafe-inline' *; " .
                "font-src 'self' data: *; " .
                "img-src 'self' data: blob: *; " .
                "connect-src 'self' ws: wss: *;";
        } else {
            // Strict CSP for production
            $csp = "default-src 'self'; " .
                "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://fonts.googleapis.com; " .
                "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.gstatic.com; " .
                "font-src 'self' https://fonts.gstatic.com; " .
                "img-src 'self' data: https:; " .
                "connect-src 'self';";
        }

        $response->headers->set('Content-Security-Policy', $csp);

        return $response;
    }
}
