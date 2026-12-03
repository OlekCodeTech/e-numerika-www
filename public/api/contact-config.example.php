<?php
/**
 * Wzór ustawień formularza. Skopiuj jako contact-config.php:
 *  - najlepiej KATALOG WYŻEJ niż public_html (np. /home/uXXXX/domains/e-numerika.pl/contact-config.php),
 *  - albo obok contact.php w public_html/api/ (dostęp z przeglądarki blokuje .htaccess).
 * Nie commituj prawdziwego pliku do repozytorium.
 *
 * Poczta domeny jest w Microsoft 365 (MX: *.mail.protection.outlook.com).
 * Bez 'smtp' formularz wysyła przez PHP mail() serwera Hostingera – wtedy rekord SPF domeny musi zawierać
 * include:_spf.mail.hostinger.com (inaczej Microsoft 365 odrzuci lub wrzuci wiadomość do spamu).
 * Z 'smtp' (smtp.office365.com, port 587, STARTTLS) wymagane jest włączone uwierzytelnianie SMTP dla skrzynki w M365.
 */
return [
    'to' => 'biuro@e-numerika.pl',
    'from' => 'biuro@e-numerika.pl',
    'from_name' => 'Formularz e-numerika.pl',
    'smtp' => [
        'host' => 'smtp.office365.com',
        'port' => 587,
        'user' => 'biuro@e-numerika.pl',
        'pass' => '', // hasło skrzynki lub hasło aplikacji M365 – puste = wysyłka przez PHP mail()
    ],
    'rate_limit' => 5,
    'dry_run' => false,
    // Google reCAPTCHA v3: klucz TAJNY (Secret key). Klucz witryny (Site key) idzie do .env.production jako NEXT_PUBLIC_RECAPTCHA_SITE_KEY.
    'recaptcha_secret' => '',
    'recaptcha_min_score' => 0.5,
];
