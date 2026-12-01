import PageTitle from "../../../components/PageTitle/PageTitle.jsx";
import "./Calendar.css";

function Calendar() {
    return (
        <div className="calendar-user">

            <PageTitle
                title="Lịch Đăng Ký"
                description="Theo dõi lịch đăng ký phòng và thiết bị."
            />

            <div className="calendar-container">

               <div className="calendar-header">

                    <div className="calendar-heading">
                        <button>
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>

                        <h2>Tháng 11 / 2026</h2>

                        <button>
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </div>

                    <div className="calendar-note">
                        <span className="room-note"></span>
                        Lịch đăng ký phòng

                        <span className="tool-note"></span>
                        Lịch đăng ký thiết bị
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

                        <div className="calendar-day"><span>1</span></div>
                        <div className="calendar-day"><span>2</span></div>
                        <div className="calendar-day"><span>3</span></div>
                        <div className="calendar-day"><span>4</span></div>
                        <div className="calendar-day">
                            <span>5</span>
                            <div className="calendar-event room">
                                <strong>Phòng Máy H003</strong>
                                <small>08:00 - 10:00</small>
                            </div>
                        </div>

                        <div className="calendar-day"><span>6</span></div>
                        <div className="calendar-day"><span>7</span></div>
                        <div className="calendar-day"><span>8</span></div>
                        <div className="calendar-day"><span>9</span></div>
                        <div className="calendar-day"><span>10</span></div>
                        <div className="calendar-day"><span>11</span></div>

                        <div className="calendar-day">
                            <span>12</span>
                            <div className="calendar-event tool">
                                <strong>Máy Chiếu Epson</strong>
                                <small>13:00 - 15:00</small>
                            </div>
                        </div>

                        <div className="calendar-day"><span>13</span></div>
                        <div className="calendar-day"><span>14</span></div>
                        <div className="calendar-day"><span>15</span></div>
                        <div className="calendar-day"><span>16</span></div>
                        <div className="calendar-day"><span>17</span></div>
                        <div className="calendar-day"><span>18</span></div>

                        <div className="calendar-day"><span>19</span></div>
                        <div className="calendar-day"><span>20</span></div>
                        <div className="calendar-day"><span>21</span></div>
                        <div className="calendar-day"><span>22</span></div>
                        <div className="calendar-day"><span>23</span></div>
                        <div className="calendar-day"><span>24</span></div>
                        <div className="calendar-day"><span>25</span></div>

                        <div className="calendar-day"><span>26</span></div>
                        <div className="calendar-day"><span>27</span></div>
                        <div className="calendar-day">
                            <span>28</span>
                            <div className="calendar-event room">
                                <strong>Phòng Máy H005</strong>
                                <small>14:00 - 16:00</small>
                            </div>
                        </div>
                        <div className="calendar-day"><span>29</span></div>
                        <div className="calendar-day"><span>30</span></div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Calendar;
