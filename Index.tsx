import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TimeSlotGrid } from "@/components/TimeSlotGrid";
import { BookingForm } from "@/components/BookingForm";
import { MyBooking } from "@/components/MyBooking";
import { getProgramDates } from "@/lib/bookingStore";
import { Ear, CalendarCheck, ClipboardList } from "lucide-react";

const Index = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const programDates = getProgramDates();

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleBooked = () => {
    setSelectedDate(undefined);
    setSelectedTime(null);
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/20">
              <Ear className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">
                Hearing Conservation Program
              </h1>
              <p className="text-sm text-muted-foreground">
                Schedule your audiometric testing appointment
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <Tabs defaultValue="book" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="book" className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4" />
              Book Slot
            </TabsTrigger>
            <TabsTrigger value="my-booking" className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4" />
              My Booking
            </TabsTrigger>
          </TabsList>

          <TabsContent value="book" className="space-y-6" key={refreshKey}>
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Date Picker */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4" />
                    Select Date
                  </h3>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    disabled={(date) =>
                      !programDates.some(
                        (d) => d.toDateString() === date.toDateString()
                      )
                    }
                    className="rounded-lg border bg-background p-3 pointer-events-auto"
                  />
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground mb-1">
                      {format(selectedDate, "EEEE, MMMM d, yyyy")}
                    </p>
                    <TimeSlotGrid
                      selectedDate={format(selectedDate, "yyyy-MM-dd")}
                      selectedTime={selectedTime}
                      onSelectTime={setSelectedTime}
                    />
                  </div>
                )}
              </div>

              {/* Booking Form */}
              {selectedDate && selectedTime && (
                <BookingForm
                  selectedDate={format(selectedDate, "yyyy-MM-dd")}
                  selectedTime={selectedTime}
                  onBooked={handleBooked}
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="my-booking">
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <MyBooking />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
