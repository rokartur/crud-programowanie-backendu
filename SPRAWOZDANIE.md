# SPRAWOZDANIE Z PROJEKTU
## Narzędzia wspierające proces wytwarzania oprogramowania

**Autor:** Artur
**Nr albumu:** 147715
**Data:** 23 Stycznia 2026
**Temat:** Projekt i konfiguracja zestawu narzędzi dla aplikacji "Todo CRUD API"

---

## 1. Wstęp

Celem projektu było zaprojektowanie środowiska wytwórczego oraz implementacja prostej aplikacji backendowej, z naciskiem na praktyczne zastosowanie narzędzi inżynierii oprogramowania. Projekt obejmuje konfigurację systemu kontroli wersji, zarządzanie zależnościami, automatyzację procesów budowania i testowania oraz dokumentację.

## 2. Zakres Funkcjonalny Aplikacji

Zaimplementowano aplikację typu REST API (Todo List), która realizuje pełną funkcjonalność biznesową CRUD (Create, Read, Update, Delete) dla obiektu `Todo`.

Główne funkcje:
1.  **Dodawanie zadań (Create)**: Tworzenie nowych zadań z walidacją danych (wymagany niepusty tytuł).
2.  **Przeglądanie zadań (Read)**: Pobieranie listy wszystkich zadań oraz szczegółów konkretnego zadania po ID.
3.  **Edycja zadań (Update)**: Aktualizacja statusu (wykonane/niewykonane) oraz treści zadania.
4.  **Usuwanie zadań (Delete)**: Trwałe usuwanie rekordów.

Aplikacja jest przystosowana do uruchomienia zarówno lokalnie (środowisko deweloperskie), jak i w kontenerach (symulacja środowiska produkcyjnego/chmurowego).

## 3. Wykorzystane Narzędzia i Ich Rola w Procesie Wytwórczym

W projekcie zastosowano następujący zestaw narzędzi, zgodnie z wymaganiami zadania:

### 3.1. System Kontroli Wersji: Git

Do zarządzania kodem źródłowym wykorzystano system **Git**. Repozytorium zawiera pełną historię prac (powyżej 10 commitów) z zachowaniem konwencji *Conventional Commits* (np. `feat:`, `fix:`, `docs:`).

**Do czego służy Git w tym projekcie?**
*   **Śledzenie historii zmian:** Umożliwia powrót do poprzednich wersji kodu w przypadku wystąpienia błędu (regresji).
*   **Bezpieczeństwo pracy:** Pozwala na eksperymentowanie na osobnych gałęziach (branchach) bez ryzyka uszkodzenia głównej, działającej wersji aplikacji.
*   **Organizacja pracy:** Struktura commitów służy jako dokumentacja postępów prac, pokazując co i dlaczego zostało zmienione w danym kroku.

### 3.2. Zarządzanie Zależnościami: Bun (kompatybilny z npm)

Jako menedżer pakietów wybrano **Bun**. Wszystkie biblioteki (np. `elysia`, `drizzle-orm`) są zdefiniowane w pliku `package.json`, a plik `bun.lock` gwarantuje instalację dokładnie tych samych wersji bibliotek na każdym środowisku.

**Rola narzędzia:**
Zapewnia powtarzalność środowiska uruchomieniowego. Dzięki temu aplikacja działa tak samo na komputerze dewelopera, jak i na serwerze testowym (CI), eliminując problemy typu "u mnie działa".

### 3.3. Automatyzacja: Docker, Makefile i GitHub Actions

Zastosowano wielopoziomową automatyzację:
*   **Docker & Docker Compose:** Konteneryzacja aplikacji i bazy danych PostgreSQL.
*   **Makefile:** Zbiór skrótów do najczęstszych komend (np. `make dev`, `make test`).
*   **GitHub Actions (CI):** Skrypt `.github/workflows/ci.yml`.

**Jak działa automatyzacja w projekcie?**
Automatyzacja eliminuje powtarzalne czynności manualne i redukuje ryzyko błędu ludzkiego.
1.  **Lokalnie:** Komenda `docker compose up` automatycznie stawia całą infrastrukturę (baza danych + API) bez konieczności ręcznej instalacji PostgreSQL w systemie.
2.  **W chmurze (CI):** Przy każdym wypchnięciu kodu do repozytorium (push), system GitHub Actions automatycznie:
    *   Pobiera kod.
    *   Stawia czyste środowisko testowe.
    *   Instaluje zależności.
    *   Uruchamia testy.
    Dzięki temu mamy pewność, że nowa zmiana nie zepsuła istniejących funkcjonalności (Continuous Integration).

### 3.4. Testowanie: Bun Test

Przygotowano zestaw testów integracyjnych (`src/tests/todos.test.ts`) wykorzystując framework `bun:test`. Testy pokrywają ścieżki pozytywne (udane dodanie zadania) oraz negatywne (błąd walidacji, brak zasobu).

**Do czego służą testy i jaki problem rozwiązują?**
*   **Weryfikacja poprawności:** Automatycznie sprawdzają, czy aplikacja realizuje założenia biznesowe (czy API zwraca to, co powinno).
*   **Ochrona przed regresją:** Pozwalają bezpiecznie wprowadzać zmiany w kodzie (refaktoryzacja). Jeśli zmiana "zepsuje" coś, co działało wcześniej, testy to natychmiast wykryją.
*   **Dokumentacja zachowania:** Kod testów pokazuje, jak system powinien zachowywać się w określonych sytuacjach (np. przy próbie dodania pustego tytułu).

### 3.5. Dokumentacja: README.md

Głównym elementem dokumentacji jest plik `README.md`.

**Jaką rolę pełni dokumentacja?**
*   **Instruktażową:** Krok po kroku wyjaśnia, jak uruchomić projekt na czystym komputerze ("Onboarding").
*   **Architektoniczną:** Wyjaśnia strukturę projektu i zastosowane technologie, co ułatwia nowym osobom zrozumienie kodu.
*   **Użytkową:** Opisuje dostępne endpointy API, pozwalając na korzystanie z aplikacji bez analizy kodu źródłowego.

## 4. Wymagania Techniczne i Struktura

Projekt spełnia wymagania techniczne:
*   **Przenośność:** Dzięki Dockerowi i instrukcji w README, projekt jest możliwy do uruchomienia na dowolnym komputerze z zainstalowanym Dockerem.
*   **Struktura katalogów:** Jest przejrzysta i logicznie podzielona (`src/routes`, `src/db`, `src/tests`), co ułatwia nawigację.
*   **Nazewnictwo:** Zastosowano konwencje języka angielskiego i standardy TypeScript.

## 5. Podsumowanie

Projekt został zrealizowany zgodnie z wytycznymi. Aplikacja "Todo CRUD API" działa poprawnie, jest w pełni otestowana (3+ testy automatyczne), a proces jej wytwarzania wspierany jest przez nowoczesne narzędzia inżynierskie (Git, Docker, CI). Dokumentacja pozwala na łatwą weryfikację i uruchomienie rozwiązania.