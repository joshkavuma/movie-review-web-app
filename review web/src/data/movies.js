import AvengersEndgame from '../movie images/endgame.jpe'
import Avatar from '../movie images/wayofwater.jpe'
import Acrimony from '../movie images/acrimony.jpe'
import ArmyofTheDead from '../movie images/army of the dead.jpe'
import WorldWarZ from '../movie images/warz.jpe'
import InfinityWar from '../movie images/infinitywar.jpe'
import RushHour2 from '../movie images/rush hour 2.jpe'
import MyFault from '../movie images/my fault.jpe'
import YourFault from '../movie images/your fault.jpe'
import ResidentEvil from '../movie images/resident.jpe'
import Coming2America from '../movie images/coming to america.jpe'
import Coming2America2 from '../movie images/coming to america 2.jpe'

const movies = [
    {
        id: 1,
        title: 'Avengers: Endgame',
        image: AvengersEndgame,
        description: 'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.',
        rating: 8.4,
        releaseDate: '2019-04-26',
    },
    {
        id: 2,
        title: 'Avatar: The Way of Water',
        image: Avatar,
        description: 'Set more than a decade after the events of the first film, "Avatar: The Way of Water" follows the Sully family as they navigate new challenges and explore the mysteries of Pandora\'s oceans.',
        rating: 7.8,
        releaseDate: '2022-12-16',
    },
    {
        id: 3,
        title: 'Acrimony',
        image: Acrimony,
        description: 'A woman\'s life takes a dark turn when her husband betrays her, leading to a series of events that reveal the depths of her anger and resentment.',
        rating: 6.1,
        releaseDate: '2018-03-30',
    },
    {
        id: 4,
        title: 'Army of the Dead',
        image: ArmyofTheDead,
        description: 'Following a zombie outbreak in Las Vegas, a group of mercenaries takes on a dangerous heist in the quarantine zone, facing hordes of the undead and their own personal demons.',
        rating: 5.8,
        releaseDate: '2021-05-14',
    },
    {
        id: 5,
        title: 'World War Z',
        image: WorldWarZ,
        description: 'A former United Nations investigator is tasked with finding the source of a global zombie pandemic, racing against time to prevent the collapse of civilization.',
        rating: 7.0,
        releaseDate: '2013-06-21',
    },
    {
        id: 6,
        title: 'Avengers: Infinity War',
        image: InfinityWar,
        description: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation and ruin puts an end to the universe.',
        rating: 8.5,
        releaseDate: '2018-04-27',
    },
    {
        id: 7,
        title: 'Rush Hour 2',
        image: RushHour2,
        description: 'Detectives Carter and Lee travel to Hong Kong to investigate a counterfeiting ring, leading to a series of comedic and action-packed encounters.',
        rating: 6.6,
        releaseDate: '2001-08-03',
    },
    {
        id: 8,
        title: 'My Fault',
        image: MyFault,
        description: 'A young woman navigates the complexities of love and betrayal, discovering that the consequences of her actions may be more than she can bear.',
        rating: 6.9,
        releaseDate: '2023-02-14',
    },
    {
        id: 9,
        title: 'Your Fault',
        image: YourFault,
        description: 'In a gripping tale of revenge and redemption, a man seeks to right the wrongs of his past, only to find that the path to forgiveness is fraught with unexpected challenges.',
        rating: 7.2,
        releaseDate: '2023-05-10',
    },
    {
        id: 10,
        title: 'Resident Evil',
        image: ResidentEvil,
        description: 'A special military unit fights to contain a viral outbreak that turns humans into bloodthirsty creatures, uncovering a sinister conspiracy in the process.',
        rating: 6.7,
        releaseDate: '2002-03-15',
    },
    {
        id: 11,
        title: 'Coming 2 America',
        image: Coming2America,
        description: 'A sequel to the classic comedy, Prince Akeem returns to America to find his long-lost son and groom him to be the next king of Zamunda.',
        rating: 5.3,
        releaseDate: '2021-03-05',
    },
    {
        id: 12,
        title: 'Coming 2 America 2',
        image: Coming2America2,
        description: 'In this follow-up to the beloved comedy, Prince Akeem faces new challenges as he navigates the complexities of modern life and the responsibilities of royalty.',
        rating: 5.6,
        releaseDate: '2023-07-15',
    },

]

export function getMovies() {
    return movies;
}

export function getMovieById(id) {
    return movies.find((movie) => movie.id === Number(id));
}

