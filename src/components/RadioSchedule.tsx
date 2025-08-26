import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Clock } from "lucide-react";

const schedule = [
    { time: '08:00 - 10:00', show: 'Morning Drive with DJ Rakib', host: 'DJ Rakib' },
    { time: '10:00 - 12:00', show: 'Top 40 Hits', host: 'Aria' },
    { time: '12:00 - 14:00', show: 'Lunchtime Mix', host: 'DJ Sumon' },
    { time: '14:00 - 16:00', show: 'Throwback Thursday', host: 'Classic Crew' },
    { time: '16:00 - 18:00', show: 'The Evening Rush', host: 'Nadia' },
    { time: '18:00 - 20:00', show: 'Rock On!', host: 'Alex' },
]

export default function RadioSchedule() {
    return (
        <section className="py-12">
            <h2 className="text-3xl font-headline font-bold text-primary mb-8 text-center">Radio Schedule</h2>
            <Card>
                <CardContent className="p-0">
                    <div className="divide-y divide-border">
                        {schedule.map((item, index) => (
                            <div key={index} className="grid grid-cols-3 md:grid-cols-4 gap-4 p-4 items-center hover:bg-muted/50 transition-colors">
                                <div className="flex items-center gap-2 text-primary font-bold">
                                    <Clock className="h-4 w-4" />
                                    <span>{item.time}</span>
                                </div>
                                <div className="col-span-2 md:col-span-2">
                                    <p className="font-semibold">{item.show}</p>
                                </div>
                                <div className="text-muted-foreground text-right md:text-left">
                                    <p>{item.host}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </section>
    )
}
