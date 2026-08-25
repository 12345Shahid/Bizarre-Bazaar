# The Bizarre Bazaar (Next.js Conceptual E-Commerce)

The Bizarre Bazaar is a satirical e-commerce platform dedicated to the exchange of abstract concepts and intangible goods. Built with Next.js 16, this application offers a seamless marketplace for items like "Silence", "Afternoon Light", and "Lost Motivation".

## 🎯 Purpose
To showcase modern React Context API state management for complex cart systems, Next.js App Router mechanics, and creative data modeling, all wrapped in a humorous and provocative concept.

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    subgraph State [React Context API]
        Context["JholaContext (Cart State)"]
        Provider["JholaProvider"]
    end
    
    subgraph Data [Conceptual Catalog]
        Store["vander.js (Static Data)"]
    end
    
    subgraph UI [Next.js App Router]
        Shop["Shop Page"]
        Product["Product Details"]
        Cart["Cart View"]
        Nav["Navigation Bar"]
    end
    
    Provider -->|"Wraps Application"| UI
    Store -->|"Feeds Data"| Shop
    Store -->|"Feeds Data"| Product
    Shop -->|"Dispatch: Add Item"| Context
    Product -->|"Dispatch: Add Item"| Context
    Context -->|"Reads State"| Cart
    Context -->|"Reads Badge Count"| Nav
```

## ✨ Features

- **Conceptual Product Catalog**: A static, curated JSON array (`vander.js`) featuring abstract items, showcasing clean separation of data and UI.
- **Global Context Cart Management**: Utilizes React's `createContext` and `useContext` to build a globally accessible shopping cart (`JholaContext`), avoiding prop-drilling across the Next.js layout.
- **Dynamic Routing**: Leverages Next.js dynamic segments (`/product/[id]`) to dynamically generate detail pages for intangible goods.
- **Express Checkout**: Streamlined checkout process flow with a robust clear-cart implementation.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `JholaContext`, `dhuka_jhola_te`, `faka_koro`) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)

### Installation
1. **Clone the repository**:
   ```bash
   git clone https://github.com/12345Shahid/Bizarre-Bazaar.git
   cd Bizarre-Bazaar
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore the bazaar.

## 📜 License
MIT License
