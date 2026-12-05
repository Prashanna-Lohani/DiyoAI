"""The admin app's sidebar, so the Django admin lists the same sections in the same order.

key -> (label, group). The order of this dict is the order of the sidebar.
"""

SECTIONS = {
    "settings": ("Navbar & Footer", "Site"),
    "hero": ("Hero", "Home page"),
    "home-layout": ("Section order", "Home page"),
    "home-milestones": ("Milestones", "Home page"),
    "home-services": ("Language Services", "Home page"),
    "home-clients": ("Clients & Partners", "Home page"),
    "home-solutions": ("Language Solutions", "Home page"),
    "home-preservation": ("Language Preservation", "Home page"),
    "home-awards": ("Awards", "Home page"),
    "home-news": ("In the news", "Home page"),
    "home-testimonials": ("Testimonials", "Home page"),
    "preservation-page": ("Language Preservation page", "Pages"),
    "service-pages": ("Service pages", "Pages"),
    "solution-pages": ("Solution pages", "Pages"),
    "docs": ("Developers & Docs", "Pages"),
}

GROUPS = ["Site", "Home page", "Pages"]
