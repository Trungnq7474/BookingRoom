import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import "./Calendar.css";
import useCalendar from "../../../hooks/useCalendar.js";

function Calendar() {

    const { bookings, currentDate, changeMonth } = useCalendar();

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const startDay = (firstDay + 6) % 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPreviousMonth = new Date(year, month, 0).getDate();

    const days = [];

    for (let i = 0; i < 42; i++) {

        const day = i - startDay + 1;

        if (day <= 0) {
            days.push({
                day: daysInPreviousMonth + day,
                month: month === 0 ? 11 : month - 1,
                year: month === 0 ? year - 1 : year
            });
        }
        else if (day > daysInMonth) {
            days.push({
                day: day - daysInMonth,
                month: month === 11 ? 0 : month + 1,
                year: month === 11 ? year + 1 : year
            });
        }
        else {
            days.push({
                day: day,
                month: month,
                year: year
            });
        }
    }

    return (
        <div className="calendar-user">

            <PageTitle
                title="Lịch Đăng Ký"
                description="Theo dõi lịch đăng ký phòng và thiết bị."
            />

            <div className="calendar-container">

                <div className="calendar-header">

                    <div className="calendar-heading">

                        <button onClick={() => changeMonth(-1)}>
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>

                        <h2>Tháng {month + 1} / {year}</h2>

                        <button onClick={() => changeMonth(1)}>
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>

                    </div>

                    <div className="calendar-note">
                        <span className="room-note"></span>
                        <span>Phòng</span>

                        <span className="tool-note"></span>
                        <span>Thiết Bị</span>
                    </div>

                </div>

                <div className="calendar-grid">

                    <div className="calendar-week">
                        <div>Thứ 2</div>
                        <div>Thứ 3</div>
                        <div>Thứ 4</div>
                        <div>Thứ 5</div>
                        <div>Thứ 6</div>
                        <div>Thứ 7</div>
                        <div>Chủ Nhật</div>
                    </div>

                    <div className="calendar-days">

                        {days.map((item, index) => (

                            <div
                                className={`calendar-day ${
                                    item.month !== month ? "other-month" : ""
                                }`}
                                key={index}
                            >

                                <span>{item.day}</span>

                                {bookings
                                    .filter((booking) =>
                                        new Date(booking.start_time).getDate() === item.day &&
                                        new Date(booking.start_time).getMonth() === item.month &&
                                        new Date(booking.start_time).getFullYear() === item.year
                                    )
                                    .map((booking) => (

                                        <div
                                            className={`calendar-event ${
                                                booking.type === "Thiết Bị" ? "tool" : "room"
                                            }`}
                                            key={booking.booking_id}
                                        >

                                            <strong>{booking.name}</strong>

                                            <small>
                                                {new Date(booking.start_time).toLocaleTimeString("vi-VN", {
                                                    hour: "2-digit",
                                                    minute: "2-digit"
                                                })}
                                                {" - "}
                                                {new Date(booking.end_time).toLocaleTimeString("vi-VN", {
                                                    hour: "2-digit",
                                                    minute: "2-digit"
                                                })}
                                            </small>
                                        </div>
                                    ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Calendar;
