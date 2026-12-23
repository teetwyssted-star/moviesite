type HallId = import ("@/constants/halls").HallId;

type Hall = {
    rows: number;
    columns: number;
    removed: string[];
    vipRows: string[];
    aislesAfter: number[];
};  

type Movie = {
    id: number;
    title: string;
    vote_average: number;
    genre_ids: number[];
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
};

type MovieListItem = {
    hall: HallId;
    movie: Movie;
    genre: string;
    nextSlot: string;
};

type MovieVideo = {
    key: string
}
 
type BookingPanelProps = {
    hall: HallId;
    movieTitle: string;
}

type Booking = {
    id: string;
    movieTitle: string;
    hall: string;
    date: string;
    time: string;
    seats: string[];
    totalPrice: number;
    fullName: string;
    phone: string;
    checkedIn?: boolean;
}