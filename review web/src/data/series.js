import icarly from '../show images/icarly.jpe'
import samandcat from '../show images/sam.jpe'
import victorious from '../show images/victorious.jpe'
import henrydanger from '../show images/henry.jpe'
import drakeandjosh from '../show images/dj.jpe'
import labrats from '../show images/labrats.jpe'
import mechx4 from '../show images/mechx4.jpe'
import avatar from '../show images/avatar.jpe'
import sidehustle from '../show images/sidehustle.jpe'
import hauntedhathaways from '../show images/haunted.jpe'
import youngdylan from '../show images/dylan.jpe'
import schoolofrock from '../show images/rock.jpe'

const shows = [
    {
        id: 1,
        title: 'iCarly',
        image: icarly,
        description: 'A web show hosted by Carly Shay and her friends, featuring comedy sketches, celebrity interviews, and various antics.',
        rating: 8.2,
        releaseDate: '2007-09-08',
    },
    {
        id: 2,
        title: 'Sam & Cat',
        image: samandcat,
        description: 'A spin-off series following the adventures of Sam Puckett and Cat Valentine as they start a babysitting business together.',
        rating: 6.0,
        releaseDate: '2013-06-08',
    },
    {
        id: 3,
        title: 'Victorious',
        image: victorious,
        description: 'A musical comedy series that follows Tori Vega as she navigates life at a performing arts high school.',
        rating: 7.5,
        releaseDate: '2010-03-27',
    },
    {
        id: 4,
        title: 'Henry Danger',
        image: henrydanger,
        description: 'A comedy series about a young boy who becomes the sidekick to a superhero, balancing his normal life with his secret identity.',
        rating: 7.1,
        releaseDate: '2014-07-26',
    },
    {
        id: 5,
        title: 'Drake & Josh',
        image: drakeandjosh,
        description: 'A sitcom that follows the lives of two teenage stepbrothers, Drake Parker and Josh Nichols, as they navigate the challenges of adolescence.',
        rating: 7.3,
        releaseDate: '2004-01-11',
    },
    {
        id: 6,
        title: 'Lab Rats',
        image: labrats,
        description: 'A science fiction comedy series about a teenager who discovers that his stepbrothers are bionic superhumans, leading to various adventures and challenges.',
        rating: 6.5,
        releaseDate: '2012-02-27',
    },
    {
        id: 7,
        title: 'Mech-X4',
        image: mechx4,
        description: 'A science fiction series that follows a high school student who discovers he can control a giant robot, leading to battles against various threats.',
        rating: 6.2,
        releaseDate: '2016-11-11',
    },
    {
        id: 8,
        title: 'Avatar: The Last Airbender',
        image: avatar,
        description: 'An animated series set in a world where people can manipulate the elements, following the journey of Aang, the last Airbender, as he seeks to bring peace to the world.',
        rating: 9.2,
        releaseDate: '2005-02-21',
    },
    {
        id: 9,
        title: 'Side Hustle',
        image: sidehustle,
        description: 'A comedy series about two best friends who start a business to make money after an accident leaves them in need of extra cash.',
        rating: 6.8,
        releaseDate: '2020-11-05',
    },
    {
        id: 10,
        title: 'Haunted Hathaways',
        image: hauntedhathaways,
        description: 'A comedy series about a family that moves into a house inhabited by ghosts, leading to humorous and spooky situations.',
        rating: 6.4,
        releaseDate: '2013-07-13',
    },
    {
        id: 11,
        title: 'Young Dylan',
        image: youngdylan,
        description: 'A comedy series that follows the life of a young rapper as he navigates the challenges of fame, family, and friendship.', 
        rating: 6.0,
        releaseDate: '2020-02-16',
    },
    {
        id: 12,
        title: 'School of Rock',
        image: schoolofrock,
        description: 'A musical comedy series based on the film of the same name, following a group of students who form a rock band under the guidance of their unconventional music teacher.',
        rating: 7.0,
        releaseDate: '2016-03-12',
    },
]

export function getShows() {
    return shows;
}

export function getShowById(id) {
    return shows.find((show) => show.id === Number(id));
}
