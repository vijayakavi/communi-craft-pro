import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import {
  LayoutDashboard,
  Users,
  Filter,
  Megaphone,
  LogOut,
  ChevronDown,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [campaignOpen, setCampaignOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/");
  };

  const isCampaignRoute = location.pathname.includes("/campaign");

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar-background border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-2">
              <Megaphone className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-sidebar-foreground">Campign</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavLink
            to="/dashboard"
            end
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/dashboard/customer-bucket"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
          >
            <Users className="h-5 w-5" />
            <span>Customer Bucket</span>
          </NavLink>

          <NavLink
            to="/dashboard/segment"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
          >
            <Filter className="h-5 w-5" />
            <span>Segment</span>
          </NavLink>

          <Collapsible open={campaignOpen} onOpenChange={setCampaignOpen}>
            <CollapsibleTrigger className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors w-full">
              <Megaphone className="h-5 w-5" />
              <span className="flex-1 text-left">Campaign</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  campaignOpen ? "transform rotate-180" : ""
                }`}
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2 ml-4 space-y-1">
              <NavLink
                to="/dashboard/campaign/create"
                className="flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors text-sm"
                activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
              >
                Create Campaign
              </NavLink>
              <NavLink
                to="/dashboard/campaign/view"
                className="flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors text-sm"
                activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
              >
                View Campaign
              </NavLink>
            </CollapsibleContent>
          </Collapsible>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
