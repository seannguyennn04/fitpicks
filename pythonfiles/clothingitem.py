import abc
class ClothingItem(abc.ABC):
    '''
    _type           :   str
    _color          :   str
    _name           :   str
    _compatability  :   list
    '''
    def __init__(self, name, type):
        self._name = name
        self._type = type
        self._fitment = ""      #relaxed or fit
        self._color_tone = ""   #warm, cool, neutral
        self._formality = ""    #sporty, casual, formal
        self._color = ""        #red, orange, yellow, green, turqoise, blue, purple
                                #white, grey, black
        self._compatability = []
        #create 3 lists with 10 values, initialized to 100
        for i in range(3):
            list = [100]*10
            self._compatability.append(list)

    @abc.abstractmethod
    def find_compatibility(self, cat1_list, cat2_list, cat3_list):
        pass

