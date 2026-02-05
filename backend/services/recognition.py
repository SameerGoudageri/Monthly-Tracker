import logging

# Configure logging to a file
logging.basicConfig(
    filename='backend_debug.log',
    level=logging.DEBUG,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def infer_domain_from_name(app_name: str) -> str:
    """Fallback logic to infer a domain from a brand name."""
    # Remove special characters and spaces, then append .com
    cleaned_name = "".join(char for char in app_name.lower() if char.isalnum())
    return f"{cleaned_name}.com"

KNOWN_APPS = {
    "netflix": "netflix.com",
    "spotify": "spotify.com",
    "hotstar": "hotstar.com",
    "prime video": "amazon.com",
    "amazon prime": "amazon.com",
    "disney+": "disneyplus.com",
    "hulu": "hulu.com",
    "hbo max": "hbomax.com",
    "youtube": "youtube.com",
    "apple music": "apple.com",
    "canva": "canva.com",
    "figma": "figma.com",
    "slack": "slack.com",
    "notion": "notion.so",
    "github": "github.com",
    "chatgpt": "openai.com",
    "openai": "openai.com",
}

def recognize_app(app_name: str) -> dict:
    """
    Detects official domain and generates Clearbit logo URL.
    Returns a dict with name, domain, and logo_url.
    """
    logging.info(f"Recognizing app '{app_name}'")
    name_lower = app_name.lower().strip()
    
    # 1. Check known apps
    domain = KNOWN_APPS.get(name_lower)
    
    # 2. Fallback to inference
    if not domain:
        domain = infer_domain_from_name(app_name)
        logging.info(f"Inferred domain '{domain}' for '{app_name}'")
    else:
        logging.info(f"Found known domain '{domain}' for '{app_name}'")
        
    logo_primary = f"https://icons.duckduckgo.com/ip3/{domain}.ico"
    logo_fallback = f"https://www.google.com/s2/favicons?domain={domain}&sz=128"
    logo_url = logo_primary  # Legacy fallback
    
    logging.info(f"Generated Primary: {logo_primary}")
    logging.info(f"Generated Fallback: {logo_fallback}")
    
    return {
        "name": app_name,
        "domain": domain,
        "logo_url": logo_url,
        "logo_primary": logo_primary,
        "logo_fallback": logo_fallback
    }
