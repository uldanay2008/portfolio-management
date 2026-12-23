let profiles = [
    {
        id: 1,
        name: 'Uldanay Bazarbay',
        email: 'uldanay@example.com',
        professionalTitle: 'Software Engineering Student',
        biography: 'I am a Software Engineering student learning web development.'
    }
];

let nextId = 2;

class Profile {
    static getAll() {
        return profiles;
    }

    static getById(id){
        return profiles.find(profile => profile.id === Number(id)) 
    }

    static create(data) {
        const newProfile = {
            id: nextId++,
            ...data
        };
        profiles.push(newProfile);
        return newProfile;
    }

    static update(id ,data){
        const profile = this.getById(id);
        if (!profile){
            return null;
        }
        Object.assign(profile, data);
        return profile;
    }

    static delete(id) {
        const index = profiles.findIndex(
            profile => profile.id === Number(id)
        );
        if (index === -1) {
            return null;
        }
        return profiles.splice(index, 1)[0];
    }
}

module.exports = Profile;